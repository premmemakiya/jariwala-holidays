import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

@Component({
  selector: "app-receipt",
  templateUrl: "./receipt.component.html",
  styleUrls: ["./receipt.component.scss"],
})
export class ReceiptComponent implements OnInit {
  loggedUser: any;
  receiptData: any;
  submitted = false;
  id: any;
  addDataForm: FormGroup;
  currentDate: string;
  currentTime: string;
  BookingData: any;
  packageDetail: any;
  PaymentModeData = [
    {
      name: "Cash",
    },
    {
      name: "Online(Bank Transfer)",
    },
    {
      name: "Online(UPI)",
    },
  ];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {
    this.getAllData();
  }

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getDetailsData();
      },
      (err) => {
        this.handleErrors(err);
      }
    );

    this.setDateAndTime();

    this.addDataForm = this.formBuilder.group({
      id: [""],
      date: [this.currentDate],
      time: [this.currentTime],
      booking_data_id: [],
      payment_mode: [, Validators.required],
      payment_amount: ["", Validators.required],
    });
  }
  async generatePDF(Id) {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      putOnlyUsedFonts: true,
    });

    // Add logo
    const logo = await this.getImage("assets/img/logo.png");
    if (logo) {
      const logoWidth = 50;
      const logoHeight = logoWidth / 4.39;
      const xPos = doc.internal.pageSize.getWidth() - logoWidth - 14;
      doc.addImage(logo, "PNG", xPos, 10, logoWidth, logoHeight);
    }

    // Filter receipt
    const filteredReceiptData = this.receiptData.filter(
      (payment) => payment.id === Id
    );

    // Header date
    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, "0")}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${today.getFullYear()}`;

    // Title
    doc.setFontSize(10).setFont("helvetica", "bold");
    doc.text(`Receipt No: ${filteredReceiptData[0].receipt_no}`, 14, 20);
    doc.setFontSize(18);
    doc.text("Package Booking Payment Receipt", 14, 30);
    doc.setFontSize(12);
    doc.text(`Date: ${formattedDate}`, 146, 30);
    doc.setLineWidth(0.5).line(14, 35, 196, 35);

    // Package Info
    let yPos = 45;
    doc.setFontSize(12).setFont(undefined, "bold");
    doc.text("Package Information", 14, yPos);
    doc.setFontSize(10).setFont("helvetica", "normal");

    yPos += 10;
    this.addFormattedText(
      doc,
      "Package Code:",
      this.packageDetail.package_code,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Package Name:",
      this.packageDetail.package_name,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Package Date:",
      this.formatDate(this.BookingData.package_date),
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Days & Nights:",
      `${this.BookingData.days || 0} Days & ${
        this.BookingData.nights || 0
      } Nights`,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Seats:",
      `${this.BookingData.couple_seat || 0} Couple Seats, ${
        this.BookingData.extraadult_seat || 0
      } Extra Adult Seats, ${
        this.BookingData.extrachild_seat || 0
      } Extra Child Seats`,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Departs By:",
      this.BookingData.diparts_by,
      yPos
    );
    if (
      this.BookingData.diparts_by === "By Train" &&
      this.BookingData.train_no
    ) {
      yPos += 7; // move down
      this.addFormattedText(doc, "Train No:", this.BookingData.train_no, yPos);
    } else if (
      this.BookingData.diparts_by === "By Air" &&
      this.BookingData.flight_no
    ) {
      yPos += 7;
      this.addFormattedText(
        doc,
        "Flight No:",
        this.BookingData.flight_no,
        yPos
      );
    } else if (
      this.BookingData.diparts_by === "By Bus" &&
      this.BookingData.bus_no
    ) {
      yPos += 7;
      this.addFormattedText(doc, "Bus No:", this.BookingData.bus_no, yPos);
    }
    yPos += 7;
    this.addFormattedText(
      doc,
      "Pick Up Date-Time:",
      `${this.formatDate(this.BookingData.pick_up_date)} ${
        this.BookingData.pick_up_time
      }`,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Pick Up Station:",
      this.BookingData.pick_up_station,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Total Rooms:",
      this.BookingData.total_rooms,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Total Extra Bed:",
      this.BookingData.total_extra_bed,
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Grand Total:",
      this.BookingData.grand_total.toString(),
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Paid Amount:",
      this.BookingData.advance_amount.toString(),
      yPos
    );
    yPos += 7;
    this.addFormattedText(
      doc,
      "Pending Amount:",
      this.BookingData.balance_amount.toString(),
      yPos
    );

    // Divider
    yPos += 7;
    doc.setLineWidth(0.1).line(14, yPos, 196, yPos);

    // Customer Info
    yPos += 10;
    doc.setFontSize(12).setFont(undefined, "bold");
    doc.text("Customer Information", 14, yPos);
    doc.setFontSize(10).setFont("helvetica", "normal");

    yPos += 10;
    this.addFormattedText(doc, "Name:", this.BookingData.customer_name, yPos);
    yPos += 7;
    this.addFormattedText(doc, "Mobile No:", this.BookingData.mobile_no, yPos);
    yPos += 7;
    this.addFormattedText(doc, "Email:", this.BookingData.email, yPos);
    yPos += 7;
    this.addFormattedText(doc, "Address:", this.BookingData.address, yPos);

    // Divider
    yPos += 7;
    doc.setLineWidth(0.1).line(14, yPos, 196, yPos);

    // Payment Info
    yPos += 10;
    doc.setFontSize(12).setFont(undefined, "bold");
    doc.text("Payment Information", 14, yPos);

    yPos += 7;
    doc.setFont("helvetica", "bold").setFontSize(10);

    const tableStartX = 14;
    const columnWidths = [16, 40, 40, 40, 46]; // No, Amount, Mode, Date, Time

    // Header row
    doc.setLineWidth(0.2).rect(tableStartX, yPos, 182, 10);
    doc.text("No", tableStartX + 2, yPos + 7);
    doc.text("Payment Amount", tableStartX + columnWidths[0] + 2, yPos + 7);
    doc.text(
      "Payment Mode",
      tableStartX + columnWidths[0] + columnWidths[1] + 2,
      yPos + 7
    );
    doc.text(
      "Date",
      tableStartX + columnWidths[0] + columnWidths[1] + columnWidths[2] + 2,
      yPos + 7
    );
    doc.text(
      "Time",
      tableStartX +
        columnWidths[0] +
        columnWidths[1] +
        columnWidths[2] +
        columnWidths[3] +
        2,
      yPos + 7
    );

    // Data rows
    yPos += 10;
    doc.setFont("helvetica", "normal");

    filteredReceiptData.forEach((payment, index) => {
      doc.rect(tableStartX, yPos, 182, 10);
      doc.text(`${index + 1}`, tableStartX + 2, yPos + 7);
      doc.text(
        `${payment.payment_amount}`,
        tableStartX + columnWidths[0] + 2,
        yPos + 7
      );
      doc.text(
        `${payment.payment_mode || "-"}`,
        tableStartX + columnWidths[0] + columnWidths[1] + 2,
        yPos + 7
      );
      doc.text(
        `${this.formatDate(payment.date)}`,
        tableStartX + columnWidths[0] + columnWidths[1] + columnWidths[2] + 2,
        yPos + 7
      );
      doc.text(
        `${payment.time}`,
        tableStartX +
          columnWidths[0] +
          columnWidths[1] +
          columnWidths[2] +
          columnWidths[3] +
          2,
        yPos + 7
      );

      yPos += 10;

      // Page break if needed
      if (yPos > 270) {
        doc.addPage();
        yPos = 20;
      }
    });

    // Notes
    yPos += 10;
    doc.setFont("helvetica", "bold").setFontSize(10);
    doc.text("Notes:", 14, yPos);

    yPos += 6;
    doc.setFont("helvetica", "normal").setFontSize(10);
    doc.text("* GIVEN RATES ARE ESTIMATED RATES.", 18, yPos);
    yPos += 6;
    doc.text(
      "* PLEASE READ CAREFULLY RULES & REGULATIONS GIVEN IN COMPANY BROCHURE BEFORE JOINING OUR TOUR / PACKAGE.",
      18,
      yPos,
      { maxWidth: 170 }
    );

    yPos += 20;

    doc.setFont("helvetica", "bold").setFontSize(10);

    // Customer Signature (Left Side)
    doc.text("CUSTOMER SIGNATURE.", 14, yPos);

    // Estimate Rate Given By (Right Side)
    doc.text("ESTIMATE RATE GIVEN BY", 150, yPos);

    doc.save(
      `PackageBookingPaymentReceipt_${filteredReceiptData[0].receipt_no}.pdf`
    );
  }

  incrementReceiptNumber(receiptNumber: string): string {
    // Extract the numeric part of the receipt number and increment it
    const numberPart = parseInt(receiptNumber.substring(3), 10) + 1;

    // Ensure the number part is always 3 digits by padding with leading zeros
    const newNumberPart = numberPart.toString().padStart(3, "0");

    // Return the new receipt number in the format "JWT###"
    return `JWT-PKG${newNumberPart}`;
  }

  addFormattedText(doc: jsPDF, title: string, value: string, startY: number) {
    doc.setFont("helvetica", "bold");
    doc.text(title, 14, startY);
    doc.setFont("helvetica", "normal");
    doc.text(value, 60, startY);
  }

  formatDate(date: string): string {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  }

  async getImage(imagePath: string): Promise<string> {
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

  getDetailsData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.edit("package_booking/detail/" + this.id).then(
      (result: any) => {
        this.BookingData = result;

        this.rest.edit("package/detail/" + this.BookingData.package_id).then(
          (result) => {
            this.packageDetail = result;
          },
          (err) => {
            this.handleErrors(err);
          }
        );
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  get f() {
    return this.addDataForm.controls;
  }

  // generatePDF() {
  //   this.getDetailsData();
  //   this.getAllData();
  // }

  setDateAndTime() {
    const now = new Date();
    this.currentDate = now.toISOString().split("T")[0];
    this.currentTime = now.toTimeString().split(" ")[0];
  }

  getAllData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("package-payment-data/" + this.id).then(
      (result: any) => {
        this.receiptData = result.data;
      },
      (err) => this.handleErrors(err)
    );
  }

  handleErrors(err: any) {
    if (err.error) {
      for (const row in err.error) {
        this.alertService.error(err.error[row].message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
      }
    }
    this.router.navigateByUrl("/package/report");
  }

  addData() {
    this.submitted = true;

    this.addDataForm.markAllAsTouched();

    if (this.addDataForm.invalid) {
      return;
    }

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.addDataForm.get("booking_data_id").setValue(this.id);

    this.rest
      .create("package-payment-data/createupdate", this.addDataForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });

          this.resetForm();
          this.getDetailsData();
          this.getAllData();
        },
        (err) => this.handleErrors(err)
      );
  }

  resetForm() {
    this.addDataForm.reset();
    this.setDateAndTime();
    this.addDataForm.patchValue({
      date: this.currentDate,
      time: this.currentTime,
    });
    this.submitted = false;
  }

  deleteData(Id: number) {
    swal
      .fire({
        title: this.translate.instant("Are you sure?"),
        text: this.translate.instant("You won't be able to revert this!"),
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#2f8be6",
        cancelButtonColor: "#f7f7f8",
        confirmButtonText: this.translate.instant("Yes, delete it!"),
        cancelButtonText: this.translate.instant("No, cancel"),
        buttonsStyling: false,
        reverseButtons: true,
        customClass: {
          confirmButton:
            "btn btn-info btn-raised btn-custom-size-128 margin-left-10",
          cancelButton: "btn btn-outline-secondary btn-custom-size-128",
        },
      })
      .then((value) => {
        if (value.value) {
          this.rest.delete("tour-payment-data/delete/" + Id).then(
            (result: any) => {
              this.alertService.success(result.message, "", {
                progressBar: true,
                positionClass: "toast-top-center",
              });
              this.getAllData();
            },
            (err) => this.handleErrors(err)
          );
        }
      });
  }
}
