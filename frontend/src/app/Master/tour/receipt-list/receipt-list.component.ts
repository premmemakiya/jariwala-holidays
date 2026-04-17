import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

@Component({
  selector: "app-receipt-list",
  templateUrl: "./receipt-list.component.html",
  styleUrls: ["./receipt-list.component.scss"]
})
export class ReceiptListComponent implements OnInit {
  loggedUser: any;
  seatChartDetails: any[] = [];
  filteredSeatChartDetails: any[] = [];
  showTable: boolean = false;
  searchText: string = "";
  PassengerData: any;
  childData: any;
  pricinginfoData: any;
  receiptData: any;
  BookingData: any;
  TurDateData: any;
  tourDetail: any;
  users: any;
  selectedUserId: any;
  masterReceiptNote: any;
  allPaymentsData: any[] = [];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.GetData();
        this.getAllUser();
        this.getGlobalReceiptNote();
      },
      (err) => this.handleErrors(err)
    );
  }

  getGlobalReceiptNote() {
    this.rest.get("receiptnote-list").then(
      (result: any) => {
        if (result && result.length > 0) {
          this.masterReceiptNote = result[0].receipt_detail;
        }
      },
      (err) => console.warn("Could not load global receipt note:", err)
    );
  }

  getAllUser() {
    this.rest.getDatatable("get-all-users-list", "").then(
      (result: any) => {
        if (result.data && result.data.length > 0) {
          this.users = result.data;
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/login");
            break;
          default:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  isSuperAdmin(): boolean {
    return this.loggedUser?.roles?.some((r: any) => r.name === "Super Admin");
  }

  GetData() {
    this.rest.create("all=tour-booking-receipts", {}).then(
      (result: any) => {
        this.seatChartDetails = Array.isArray(result)
          ? result
          : result.data || [];
        this.filterSeatChartDetails();
        this.showTable = true;
      },
      (err) => {
        this.seatChartDetails = [];
        this.filterSeatChartDetails();
        this.showTable = true;
        if (err.status !== 404) {
          this.handleErrors(err);
        }
      }
    );
  }

  filterByUser() {
    this.filterSeatChartDetails();
  }

  isPending(balance: any): boolean {
    return Number(balance) > 0;
  }

  filterSeatChartDetails() {
    const text = this.searchText.toLowerCase();
    let data = Array.from(this.seatChartDetails);

    if (!this.isSuperAdmin()) {
      data = data.filter((item) => item.user_id === this.loggedUser.id);
    }

    if (this.isSuperAdmin() && this.selectedUserId) {
      data = data.filter((item) => item.user_id === this.selectedUserId);
    }

    this.filteredSeatChartDetails = data.filter(
      (item) =>
        item?.booking_person_name?.toLowerCase().includes(text) ||
        item?.booking_person_mno?.includes(text) ||
        item?.receipt_no?.toLowerCase().includes(text) ||
        item?.agent_name?.toLowerCase().includes(text)
    );
  }

  getDetailsData(Id) {
    if (!Id) return;
    this.rest.edit("seat_chart/detail/" + Id).then(
      (result: any) => {
        this.BookingData = result.seat_chart;
        this.PassengerData = result.passengers;
        this.childData = result.extra_children;
        this.pricinginfoData = result.booking_pricing;

        this.rest.edit("tour-payment-data/" + Id).then(
          (payRes: any) => {
            this.receiptData = payRes.data || [];
            this.allPaymentsData = this.receiptData;

            if (this.BookingData && this.BookingData.tour_date_id) {
              this.rest
                .edit("tourdates/detail/" + this.BookingData.tour_date_id)
                .then(
                  (dateRes: any) => {
                    if (dateRes && (dateRes as any).bus_type) {
                      (dateRes as any).bus_type = this.formatSeatPosition(
                        (dateRes as any).bus_type
                      );
                    }
                    if (dateRes && (dateRes as any).seat_position) {
                      (dateRes as any).seat_position = this.formatSeatPosition(
                        (dateRes as any).seat_position
                      );
                    }
                    this.TurDateData = dateRes;
                    if (this.TurDateData && this.TurDateData.tour_id) {
                      this.rest
                        .edit(
                          "tourmanagement/detail/" + this.TurDateData.tour_id
                        )
                        .then(
                          (tourRes: any) => {
                            this.tourDetail = tourRes;
                            this.generatePDF();
                          },
                          (err) => this.handleErrors(err)
                        );
                    }
                  },
                  (err) => this.handleErrors(err)
                );
            }
          },
          (err) => this.handleErrors(err)
        );
      },
      (err) => this.handleErrors(err)
    );
  }

  formatSeatPosition(position: string): string {
    if (!position) return "";
    return position.replace(/\s*\+\s*/g, "X");
  }

  formatDate(date: string): string {
    if (!date) return "";
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

  convertToAmPm(time: string): string {
    if (!time) return "";
    let parts = time.split(":");
    if (parts.length < 2) return time;
    let hour = Number(parts[0]);
    let minute = Number(parts[1]);
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    return `${hour}:${minute.toString().padStart(2, "0")} ${ampm}`;
  }

  getImage(imagePath: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/png"));
      };
      img.onerror = (err) => reject(err);
      img.src = imagePath;
    });
  }

  async generatePDF(Id: any = null) {
    const filteredReceiptData =
      (Id
        ? this.receiptData.filter((payment) => payment.id === Id)
        : this.receiptData) || [];

    // if (!filteredReceiptData || filteredReceiptData.length === 0) {
    //   this.alertService.warning("No payment data found to generate PDF.");
    //   return;
    // }

    if (!this.BookingData || !this.tourDetail) {
      this.alertService.error(
        "Required data is still loading. Please try again."
      );
      return;
    }

    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        putOnlyUsedFonts: true
      });

      let logoUrl = "assets/img/jariwala_pvt_logo.png";
      if (
        this.BookingData &&
        this.BookingData.user &&
        this.BookingData.user.logo
      ) {
        const logoPath = this.BookingData.user.logo.replace(/\\/g, "/");
        logoUrl =
          this.rest.apiUrl +
          (logoPath.startsWith("/") ? logoPath.substring(1) : logoPath);
      } else if (this.loggedUser && this.loggedUser.logo) {
        const logoPath = this.loggedUser.logo.replace(/\\/g, "/");
        logoUrl =
          this.rest.apiUrl +
          (logoPath.startsWith("/") ? logoPath.substring(1) : logoPath);
      }

      const logo = await this.getImage(logoUrl).catch((err) => {
        console.error(
          "Failed to load user logo, falling back to Jariwala",
          err
        );
        return this.getImage("assets/img/jariwala_pvt_logo.png");
      });
      const today = new Date();
      const formattedDate = `${String(today.getDate()).padStart(2, "0")}.${String(
        today.getMonth() + 1
      ).padStart(2, "0")}.${today.getFullYear()}`;

      const drawCell = (
        x: number,
        y: number,
        w: number,
        h: number,
        text: string = "",
        isBold: boolean = false,
        align: string = "left",
        fSize: number = 0
      ) => {
        doc.rect(x, y, w, h);
        if (text) {
          doc.setFont("helvetica", isBold ? "bold" : "normal");
          doc.setFontSize(fSize || fontSize);
          const splitText = doc.splitTextToSize(String(text), w - 4);
          const textX =
            align === "center"
              ? x + w / 2
              : align === "right"
                ? x + w - 2
                : x + 2;
          const lineH = (fSize || fontSize) * 0.5;
          const totalTextH = splitText.length * lineH;
          let textY = y + h / 2 - totalTextH / 2 + lineH * 0.8;
          doc.text(splitText, textX, textY, { align: align as any });
        }
      };

      let rowH = 8.5;
      let fontSize = 9;
      const x = 10;
      let y = 5; // Reduced top margin

      // Dynamic scaling for one-page fit
      const totalPassengers =
        (this.PassengerData?.length || 0) + (this.childData?.length || 0);
      const totalPayments = this.receiptData?.length || 0;
      const totalPricing = 8; // estimation of active pricing rows
      const estimatedTotalRows =
        Math.max(totalPassengers, totalPayments) +
        totalPayments +
        totalPricing +
        15;

      if (estimatedTotalRows > 22) {
        rowH = Math.max(5.5, 8.5 - (estimatedTotalRows - 22) * 0.15);
        fontSize = Math.max(7, 9 - (estimatedTotalRows - 22) * 0.08);
      }

      const drawFooter = () => {
        doc.setFont("helvetica", "italic").setFontSize(7).setTextColor(100);
        doc.text(
          "This is an electronically generated document, no signature is required",
          105,
          292,
          { align: "center" }
        );
        doc.setTextColor(0);
      };

      const receipt = filteredReceiptData[0] || {};

      const drawHeader = () => {
        if (logo) {
          doc.addImage(logo, "PNG", 55, y, 100, 18); // Slightly smaller logo
          y += 20; // Reduced gap
        } else {
          doc
            .setFont("helvetica", "bold")
            .setFontSize(18)
            .setTextColor(255, 0, 0);
          doc.text("TOUR ERP SYSTEM", 105, y + 8, { align: "center" });
          y += 15;
        }

        drawCell(x, y, 30, rowH, "RECEIPT NO.", true);
        drawCell(
          x + 30,
          y,
          35,
          rowH,
          receipt.receipt_no || this.BookingData?.receipt_no || ""
        );

        doc.setFont("helvetica", "bold").setFontSize(14).setTextColor(0, 0, 0);
        doc.text("BUS TOUR", x + 95, y + 6, { align: "center" });
        doc.rect(x + 65, y, 60, rowH);

        drawCell(x + 125, y, 25, rowH, "DATE", true, "center");
        drawCell(
          x + 150,
          y,
          40,
          rowH,
          this.formatDate(receipt.date) || formattedDate,
          false,
          "center"
        );

        y += rowH;
        drawCell(x, y, 35, rowH, "TOUR NAME", true);
        drawCell(
          x + 35,
          y,
          105,
          rowH,
          `${this.tourDetail.tour_number || ""} - ${this.tourDetail.tour_name || ""}`
        );
        drawCell(x + 140, y, 20, rowH, "DAYS", true, "center");
        drawCell(
          x + 160,
          y,
          30,
          rowH,
          String(this.tourDetail.tour_days || ""),
          false,
          "center"
        );

        // TOTAL ROOM & EXTRA BED ROW
        y += rowH;

        drawCell(x, y, 35, rowH, "TOTAL ROOM", true);
        drawCell(
          x + 35,
          y,
          55,
          rowH,
          String(this.BookingData?.total_room || ""),
          false,
          "center"
        );

        drawCell(x + 90, y, 35, rowH, "EXTRA BED", true, "center");
        drawCell(
          x + 125,
          y,
          65,
          rowH,
          String(this.BookingData?.total_extra_bed || ""),
          false,
          "center"
        );

        y += rowH;

        drawCell(x, y, 30, rowH, "BUS TYPE", true);
        drawCell(
          x + 30,
          y,
          80,
          rowH,
          `${this.TurDateData?.seat_position || ""} ${this.TurDateData?.bus_type || ""} ${this.TurDateData?.ac_nonac || ""}`.trim()
        );

        drawCell(x + 110, y, 30, rowH, "TOUR DATE", true, "center");
        drawCell(
          x + 140,
          y,
          50,
          rowH,
          this.formatDate(this.BookingData?.tour_date_data),
          false,
          "center"
        );
        // NEW SEATS ROW
        y += rowH;

        drawCell(x, y, 35, rowH, "SEATS", true);
        drawCell(x + 35, y, 155, rowH, this.BookingData?.seat_no || "");

        y += rowH;
        drawCell(x, y, 30, rowH, "BOARDING DATE", true);
        drawCell(
          x + 30,
          y,
          35,
          rowH,
          this.formatDate(this.BookingData?.tour_date_data)
        );
        drawCell(x + 65, y, 35, rowH, "BOARDING PLACE", true, "center");
        drawCell(x + 100, y, 50, rowH, this.BookingData?.boarding_place || "");
        drawCell(x + 150, y, 20, rowH, "TIME", true, "center");
        drawCell(
          x + 170,
          y,
          20,
          rowH,
          this.convertToAmPm(this.BookingData?.boarding_time),
          false,
          "center"
        );

        y += rowH;
        drawCell(x, y, 35, rowH, "CUSTOMER NAME", true);
        drawCell(
          x + 35,
          y,
          90,
          rowH,
          this.BookingData?.booking_person_name || ""
        );
        drawCell(x + 125, y, 25, rowH, "MOBILE NO.", true, "center");
        drawCell(
          x + 150,
          y,
          40,
          rowH,
          `${this.BookingData?.booking_person_mno || ""} or ${
            this.BookingData?.booking_person_mno_2 || ""
          }`,
          false,
          "center"
        );

        // ADDRESS ROW
        y += rowH;
        drawCell(x, y, 35, rowH, "ADDRESS", true);
        drawCell(
          x + 35,
          y,
          155,
          rowH,
          this.BookingData?.booking_person_address || ""
        );

        if (this.BookingData?.remark && this.BookingData.remark.trim() !== "") {
          y += rowH; // Move to next row only if remark exists

          drawCell(x, y, 35, rowH, "REMARK", true);
          drawCell(x + 35, y, 155, rowH, this.BookingData.remark);

          y += rowH + 4;
        } else {
          y += rowH + 4; // Normal spacing without remark
        }
      };

      const checkPageBreak = (neededH: number) => {
        // Since the goal is one page, we only check to avoid overflow at bottom
        if (y + neededH > 288) {
          // If we still overflow despite scaling, we must add page
          drawFooter();
          doc.addPage();
          y = 10;
          return true;
        }
        return false;
      };

      drawHeader();

      const midY = y;
      const leftW = 85;
      const rightW = 105;

      const passengerList: any[] = (
        Array.from(this.PassengerData || []) as any[]
      ).concat(
        (this.childData || []).map((c: any) => ({
          ...c,
          Passenger_name: c.child_name || c.Passenger_name || "Child"
        }))
      );
      const costItems = this.pricinginfoData || [];
      const mainTableRows = Math.max(passengerList.length, costItems.length, 6);

      drawCell(x, y, 10, rowH * 2, "SR.", true, "center");
      drawCell(
        x + 10,
        y,
        60,
        rowH * 2,
        "CUSTOMER NAME (GENDER)",
        true,
        "center"
      );
      drawCell(x + 70, y, 15, rowH * 2, "AGE", true, "center");

      let ry = midY;
      const cw1 = 40,
        cw2 = 15,
        cw3 = 25,
        cw4 = 25;
      drawCell(x + leftW, ry, rightW, rowH, "TOUR COST", true, "center");
      ry += rowH;
      drawCell(x + leftW, ry, cw1, rowH, "TYPE", true, "center", 8);
      drawCell(x + leftW + cw1, ry, cw2, rowH, "QTY", true, "center", 8);
      drawCell(
        x + leftW + cw1 + cw2,
        ry,
        cw3,
        rowH,
        "PRICE",
        true,
        "center",
        8
      );
      drawCell(
        x + leftW + cw1 + cw2 + cw3,
        ry,
        cw4,
        rowH,
        "TOTAL",
        true,
        "center",
        8
      );

      y = ry + rowH;

      for (let i = 0; i < mainTableRows; i++) {
        const p = passengerList[i];
        const item = costItems[i];
        const passText = p ? `${p.Passenger_name} (${p.gender || "N"})` : "";
        const costText = item
          ? item.pricingtypes
            ? item.pricingtypes.name
            : item.name || ""
          : "";

        const h = Math.max(
          rowH,
          doc.splitTextToSize(String(passText), 60 - 4).length * 4.5 + 2
        );
        checkPageBreak(h);

        drawCell(x, y, 10, h, p ? String(i + 1) : "", false, "center");
        drawCell(x + 10, y, 60, h, passText);
        drawCell(x + 70, y, 15, h, p ? String(p.age) : "", false, "center");

        const itemPrice = item ? item.price || item.total / item.quantity : "";
        drawCell(x + leftW, y, cw1, h, costText);
        drawCell(
          x + leftW + cw1,
          y,
          cw2,
          h,
          item ? String(item.quantity) : "",
          false,
          "center"
        );
        drawCell(
          x + leftW + cw1 + cw2,
          y,
          cw3,
          h,
          item ? String(itemPrice) : "",
          false,
          "center"
        );
        drawCell(
          x + leftW + cw1 + cw2 + cw3,
          y,
          cw4,
          h,
          item ? String(item.total) : "",
          false,
          "center"
        );

        y += h;
      }

      const pricingRows = [
        { label: "TOTAL AMOUNT", value: this.BookingData?.total_amount },
        {
          label: `GST (${this.BookingData?.gst_rate || 0}%)`,
          value: this.BookingData?.gst
        },
        { label: "DISCOUNT", value: this.BookingData?.discount },
        { label: "COMMISSION", value: this.BookingData?.commission },
        { label: "EXTRA", value: this.BookingData?.extra },
        {
          label: "GRAND TOTAL",
          value: this.BookingData?.grand_total,
          isBold: true
        },
        { label: "ADVANCE AMOUNT", value: this.BookingData?.advance_amount },
        { label: "BALANCE AMOUNT", value: this.BookingData?.balance_amount }
      ];

      pricingRows.forEach((row) => {
        if (
          (row.value !== undefined &&
            row.value !== null &&
            Number(row.value) !== 0) ||
          row.label === "GRAND TOTAL"
        ) {
          checkPageBreak(rowH);
          drawCell(
            x + leftW,
            y,
            cw1 + cw2 + cw3,
            rowH,
            row.label,
            row.isBold || false,
            "center"
          );
          drawCell(
            x + leftW + cw1 + cw2 + cw3,
            y,
            cw4,
            rowH,
            String(row.value || "0"),
            row.isBold || false,
            "center"
          );
          y += rowH;
        }
      });

      y += 6;

      checkPageBreak(rowH * 3);
      drawCell(x, y, 190, rowH, "PAYMENT HISTORY", true, "center");
      y += rowH;
      drawCell(x, y, 80, rowH, "DATE-TIME", true, "center");
      drawCell(x + 80, y, 55, rowH, "MODE", true, "center");
      drawCell(x + 135, y, 55, rowH, "AMOUNT", true, "center");
      y += rowH;

      this.receiptData.forEach((item: any) => {
        const dateTime = `${this.formatDate(item.date)} ${item.time || ""}`;
        checkPageBreak(rowH);
        drawCell(x, y, 80, rowH, dateTime, false, "center");
        drawCell(x + 80, y, 55, rowH, item.payment_mode, false, "center");
        drawCell(
          x + 135,
          y,
          55,
          rowH,
          String(item.payment_amount),
          false,
          "center"
        );
        y += rowH;
      });

      if (this.masterReceiptNote) {
        y += 6;
        checkPageBreak(15);

        doc.setFont("helvetica", "bold").setFontSize(10);
        doc.text("NOTES:", x, y);
        y += 6;

        // Create temp div to parse HTML
        const tempDiv = document.createElement("div");
        tempDiv.innerHTML = this.masterReceiptNote;

        const listItems = tempDiv.querySelectorAll("li");

        doc.setFont("helvetica", "normal").setFontSize(9);

        listItems.forEach((li: any) => {
          const text = li.innerText.trim();

          const splitText = doc.splitTextToSize(text, 175);

          checkPageBreak(splitText.length * 5);

          // Bullet
          doc.text("•", x, y);

          // Text
          doc.text(splitText, x + 5, y);

          y += splitText.length * 5 + 2;
        });

        y += 4;
      }

      drawFooter();
      const pdfBlob = doc.output("blob");
      const pdfUrl = URL.createObjectURL(pdfBlob);
      window.open(pdfUrl, "_blank");
    } catch (error) {
      console.error("PDF Generation Error:", error);
      this.alertService.error("Error generating PDF. Please check console.");
    }
  }

  handleErrors(err: any) {
    if (err.error && Array.isArray(err.error)) {
      err.error.forEach((e) => this.alertService.error(e.message, ""));
    } else if (err.error && err.error.message) {
      this.alertService.error(err.error.message, "");
    } else {
      this.alertService.error("An unexpected error occurred.", "");
    }
  }
}
