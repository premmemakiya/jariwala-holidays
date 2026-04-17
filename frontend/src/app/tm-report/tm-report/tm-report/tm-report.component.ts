import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import * as XLSX from "xlsx";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal
} from "@ng-bootstrap/ng-bootstrap";
import { id } from "@swimlane/ngx-charts";
import { param } from "jquery";

@Component({
  selector: "app-tm-report",
  templateUrl: "./tm-report.component.html",
  styleUrls: ["./tm-report.component.scss"]
})
export class TMReportComponent implements OnInit {
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  closeResult: string;
  TourData: any[];
  tourDetail: any;
  selectedTourId: number;
  tour_id: number;
  data: any[] = [];
  branchData: any;
  city: any;
  city_id: number;
  deptPlace: string;
  managerData: any[];
  cookData: any[];
  managerMobile: any;
  tour_manager: any;
  tour_managerResult: any;
  cook: any;
  cookResult: any;
  tour_managercno: any;
  cookcno: any;

  tourDatesList: any[] = [];
  selectedTourDateId: number;
  selectedTourDate: string = "";
  seatChartList: any[] = [];
  totalRooms: number = 0;
  totalExtraBeds: number = 0;

  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {
    this.searchItem = "";
  }

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTour();
        this.getBranchCity();
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/");
            break;
          case 401:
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
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  //get tour
  getTour() {
    this.rest.getDatatable("tourmanagement", this.TourData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.TourData = result;
        } else if (result && Array.isArray(result.data)) {
          this.TourData = result.data;
        } else {
          this.TourData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/");
            break;
          case 401:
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
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  //get cities from branch
  getBranchCity() {
    this.rest
      .getDatatable("branchmanagement", this.branchData)
      .then((result: any) => {
        if (result.data && result.data.length > 0) {
          this.branchData = result.data;

          let deptPlaces: string[] = [];
          const uniqueCityIds = new Set();

          const cityPromises = this.branchData.map((branch) => {
            if (!uniqueCityIds.has(branch.city_id)) {
              uniqueCityIds.add(branch.city_id);

              return this.rest
                .edit("city/edit/" + branch.city_id)
                .then((cityResult: any) => {
                  if (cityResult.city) {
                    deptPlaces.push(cityResult.city);
                  }
                });
            } else {
              return Promise.resolve();
            }
          });

          Promise.all(cityPromises).then(() => {
            this.deptPlace = deptPlaces.join(", ");
          });
        }
      });
  }

  //fetch tour-details
  getTourDetail(selectedTourId: number) {
    if (selectedTourId !== undefined) {
      this.rest.edit("tourmanagement/detail/" + selectedTourId).then(
        (result: any) => {
          this.tourDetail = result;
          this.tour_manager = this.tourDetail.tour_manager;
          if (this.tour_manager == 0) {
            this.tour_manager = "";
            this.tour_managercno = "";
          } else {
            this.rest
              .get("tourmanager/edit/" + this.tour_manager)
              .then((result) => {
                this.tour_managerResult = result;
                this.tour_manager = this.tour_managerResult.name;
                this.tour_managercno = this.tour_managerResult.contact_number;
              });
          }
          this.cook = this.tourDetail.cook;
          if (this.cook == 0) {
            this.cook = "";
            this.cookcno = "";
          } else {
            this.rest.get("cook/edit/" + this.cook).then((result) => {
              this.cookResult = result;
              this.cook = this.cookResult.name;
              this.cookcno = this.cookResult.contact_number;
            });
          }

          this.data.push(this.tourDetail);
        },
        (err) => {
          console.error("Error fetching tour details:", err);
        }
      );
    } else {
      console.error("Selected tour ID is undefined.");
    }
  }

  onTourSelectionChange(event: any) {
    this.tourDetail = null;
    this.tourDatesList = [];
    this.selectedTourDate = "";

    const selectedTour: any = event;

    if (selectedTour && selectedTour.tour_id) {
      this.rest.edit("tourdates/" + selectedTour.tour_id).then(
        (result: any) => {
          if (Array.isArray(result)) {
            this.tourDatesList = result.map((d: any) => ({
              ...d,
              formattedDate: this.formatDate(d.dates)
            }));
          }
        },
        (err) => {
          console.error(err);
        }
      );
    }
  }

  onTourDateSelectionChange(event: any) {
    const selectedDate = this.tourDatesList.find((d) => d.id === event.id);

    this.selectedTourDate = selectedDate ? selectedDate.formattedDate : "";

    if (event && event.id) {
      this.getTourDetailByDate(event.id);
    }
  }

  getSeatSortValue(seatNo: string): number {
    if (!seatNo) return 999;

    const firstSeat = seatNo.split(",")[0].trim(); // "3-UP"
    const num = firstSeat.split("-")[0];

    return isNaN(num as any) ? 999 : parseInt(num, 10);
  }

  getTourDetailByDate(tourDateId: number) {
    this.rest.edit("tourmanagement/detail-by-date/" + tourDateId).then(
      (result: any) => {
        this.tourDetail = result;

        // ✅ Seat chart data
        this.seatChartList = result.seat_chart_details || [];

        this.seatChartList = (result.seat_chart_details || []).sort((a, b) => {
          return (
            this.getSeatSortValue(a.seat_no) - this.getSeatSortValue(b.seat_no)
          );
        });

        // ✅ Calculate totals
        this.calculateTotals();

        // Manager
        this.tour_manager = result.tour_date_details.tour_manager;
        if (this.tour_manager == 0) {
          this.tour_manager = "";
          this.tour_managercno = "";
        } else {
          this.rest
            .get("tourmanager/edit/" + this.tour_manager)
            .then((res: any) => {
              this.tour_managerResult = res;
              this.tour_manager = res.name;
              this.tour_managercno = res.contact_number;
            });
        }

        // Cook
        this.cook = result.tour_date_details.cook;
        if (this.cook == 0) {
          this.cook = "";
          this.cookcno = "";
        } else {
          this.rest.get("cook/edit/" + this.cook).then((res: any) => {
            this.cookResult = res;
            this.cook = res.name;
            this.cookcno = res.contact_number;
          });
        }
      },
      (err) => {
        console.error(err);
      }
    );
  }

  calculateTotals() {
    this.totalRooms = 0;
    this.totalExtraBeds = 0;

    this.seatChartList.forEach((item) => {
      this.totalRooms += Number(item.total_room || 0);
      this.totalExtraBeds += Number(item.total_extra_bed || 0);
    });
  }

  getSeatCount(seatNo: string): number {
    if (!seatNo) return 0;
    return seatNo.split(",").length;
  }

  formatDate(dateString: string): string {
    const dateParts = dateString.split("-");
    return `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
  }

  prepareDataForExcel(tourDetail: any): any[] {
    const data = [];

    // Title
    data.push(["Tour Manager Report"]);
    data.push([]);

    // Tour Info
    data.push(["Tour Name", tourDetail.tour_details.tour_name]);
    data.push(["Tour No", tourDetail.tour_details.tour_number]);
    data.push(["Days", tourDetail.tour_details.tour_days]);
    data.push(["Dept Place", this.deptPlace]);
    data.push([]);

    // Header
    data.push([
      "#",
      "Seat No",
      "Passenger Name",
      "Contact No",
      "Pickup Place",
      "Total Seats",
      "Rooms",
      "Extra Beds",
      "Remark"
    ]);

    let index = 1;

    this.seatChartList.forEach((booking) => {
      const contact =
        booking.booking_person_mno +
        (booking.booking_person_mno_2
          ? ", " + booking.booking_person_mno_2
          : "");

      const totalSeats = booking.seat_no
        ? booking.seat_no.split(",").length
        : 0;

      data.push([
        index,
        booking.seat_no,
        booking.booking_person_name || "",
        contact,
        booking.boarding_place,
        totalSeats,
        booking.total_room || 0,
        booking.total_extra_bed || 0,
        ""
      ]);

      index++;
    });

    // TOTAL
    data.push([]);
    data.push([
      "",
      "",
      "",
      "",
      "TOTAL",
      this.seatChartList.reduce(
        (sum, b) => sum + this.getSeatCount(b.seat_no),
        0
      ),
      this.totalRooms,
      this.totalExtraBeds
    ]);

    return data;
  }

  getTotalRows(booking: any): number {
    const passengerCount = booking.passengers?.length || 0;
    const childCount = booking.extraChildren?.length || 0;

    // minimum 1 row
    return Math.max(passengerCount + childCount, 1);
  }

  generateExcelReport(): void {
    const data = this.prepareDataForExcel(this.tourDetail);

    const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(wb, ws, "Tour Report");

    // ✅ Column Width
    ws["!cols"] = [
      { wch: 5 },
      { wch: 18 },
      { wch: 28 },
      { wch: 22 },
      { wch: 22 },
      { wch: 12 },
      { wch: 10 },
      { wch: 12 },
      { wch: 20 }
    ];

    // ✅ Row Height (for wrap)
    ws["!rows"] = data.map(() => ({ hpt: 25 }));

    // ✅ Apply Border + Wrap to ALL cells
    Object.keys(ws).forEach((cell) => {
      if (cell.startsWith("!")) return;

      ws[cell].s = {
        alignment: {
          wrapText: true,
          vertical: "center",
          horizontal: "left"
        },
        border: {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" }
        }
      };
    });

    // ✅ Title Merge + Style
    ws["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 8 } }];

    if (ws["A1"]) {
      ws["A1"].s = {
        font: { bold: true, sz: 14 },
        alignment: { horizontal: "center" }
      };
    }

    // ✅ Header Bold (Row index = 5)
    const headerRow = 5;

    const range = XLSX.utils.decode_range(ws["!ref"]);

    for (let C = range.s.c; C <= range.e.c; ++C) {
      const cellAddress = XLSX.utils.encode_cell({ r: headerRow, c: C });

      if (!ws[cellAddress]) continue;

      ws[cellAddress].s = {
        font: { bold: true },
        alignment: {
          horizontal: "center",
          vertical: "center",
          wrapText: true
        },
        border: {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" }
        }
      };
    }

    // ✅ TOTAL Row Bold
    const totalRowIndex = data.length - 1;

    for (let C = 0; C <= 8; C++) {
      const addr = XLSX.utils.encode_cell({ r: totalRowIndex, c: C });

      if (!ws[addr]) continue;

      ws[addr].s = {
        font: { bold: true },
        alignment: { horizontal: "center" },
        border: {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" }
        }
      };
    }

    const fileName = `${this.tourDetail.tour_details.tour_name}_Report.xlsx`;

    XLSX.writeFile(wb, fileName);
  }
}
