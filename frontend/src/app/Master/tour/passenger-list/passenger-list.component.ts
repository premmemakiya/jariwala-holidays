import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal
} from "@ng-bootstrap/ng-bootstrap";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import * as XLSX from "xlsx";

@Component({
  selector: "app-passenger-list",
  templateUrl: "./passenger-list.component.html",
  styleUrls: ["./passenger-list.component.scss"]
})
export class PassengerListComponent implements OnInit {
  loggedUser: any;
  passenger_list: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  tourDetail: any;
  id: any;
  tourdatesDetails: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService,
    private formBuilder: FormBuilder
  ) {
    this.searchItem = "";
  }
  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTourData();
        this.getAllData();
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

  showTable: boolean = true;

  getAllData() {
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      paging: false,
      ordering: false,
      columnDefs: [{ orderable: false, targets: [3] }],
      info: false,
      processing: true
    };

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("booking_masterData/" + this.id).then(
      (result: any) => {
        let groupedData: any[] = [];
        let processedSeatCharts = new Set();

        // 👉 Step 1: Group બનાવો
        result.data.forEach((passenger: any) => {
          const seatChartId = passenger.seat_chart?.id;

          if (!seatChartId || processedSeatCharts.has(seatChartId)) {
            return;
          }

          processedSeatCharts.add(seatChartId);

          const groupPassengers = result.data.filter(
            (p: any) => p.seat_chart?.id === seatChartId
          );

          // 👉 First passenger seat number for sorting group
          const firstSeat = groupPassengers[0]?.seat_no;

          groupedData.push({
            seat_no: firstSeat,
            passengers: groupPassengers,
            children: passenger.seat_chart?.booking_extra_child || []
          });
        });

        // 👉 Step 2: Group sort કરો (Seat No પ્રમાણે)
        groupedData.sort((a, b) => {
          return (
            this.getSeatSortValue(a.seat_no) - this.getSeatSortValue(b.seat_no)
          );
        });

        // 👉 Step 3: Flatten કરો (Parent + Children together)
        let finalList: any[] = [];

        groupedData.forEach((group) => {
          // ✅ Parent passengers
          group.passengers.forEach((p: any) => {
            finalList.push(p);
          });

          // ✅ Children (same group નીચે)
          group.children.forEach((child: any) => {
            finalList.push({
              seat_no: "-",
              Passenger_name: `${child.child_name} (Child)`,
              gender: child.gender,
              age: child.age,
              seat_chart: group.passengers[0].seat_chart
            });
          });
        });

        this.passenger_list = finalList;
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  getSeatSortValue(seatNo: string): number {
    if (!seatNo || seatNo === "-") return 999;

    const firstSeat = seatNo.split(",")[0].trim(); // "3-UP"
    const num = firstSeat.split("-")[0];

    return isNaN(num as any) ? 999 : parseInt(num, 10);
  }

  getTourData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.edit("tourdates/detail/" + this.id).then(
      (result: any) => {
        this.tourdatesDetails = result;
        this.rest.edit("tourmanagement/detail/" + result.tour_id).then(
          (result) => {
            this.tourDetail = result;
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
                this.router.navigateByUrl("/tour/list");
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
                this.router.navigateByUrl("/tour/list");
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
                this.router.navigateByUrl("/tour/list");
                break;
            }
          }
        );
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  exportToExcel(): void {
    const tourName = this.tourDetail?.tour_name || "Tour";
    const tourDate = this.tourdatesDetails?.dates
      ? new Date(this.tourdatesDetails.dates).toLocaleDateString("en-GB")
      : "Date";

    const data: any[] = [];

    // ✅ Title
    data.push(["Passenger List Report"]);
    data.push([]);

    // ✅ Tour Info
    data.push(["Tour Name", tourName]);
    data.push(["Tour Date", tourDate]);
    data.push([]);

    // ✅ Table Header
    data.push(["#", "Seat No", "Name", "Gender", "Age", "Address"]);

    // ✅ Data Rows
    let index = 1;
    this.passenger_list.forEach((p: any) => {
      data.push([
        index++,
        p.seat_no || "-",
        p.Passenger_name || "",
        p.gender || "",
        p.age || "",
        p.seat_chart?.booking_person_address || ""
      ]);
    });

    // ✅ Create sheet
    const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(data);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Passengers");

    // ✅ Column Width
    ws["!cols"] = [
      { wch: 5 },
      { wch: 12 },
      { wch: 25 },
      { wch: 10 },
      { wch: 8 },
      { wch: 35 }
    ];

    // ✅ Row height
    ws["!rows"] = data.map(() => ({ hpt: 25 }));

    // ✅ Apply border + wrap to ALL cells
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

    // ✅ Merge Title
    ws["!merges"] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }];

    // ✅ Title Style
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

    // ✅ File Name
    const fileName = `${tourName}_${tourDate}_Passenger_List.xlsx`;

    XLSX.writeFile(wb, fileName);
  }
}
