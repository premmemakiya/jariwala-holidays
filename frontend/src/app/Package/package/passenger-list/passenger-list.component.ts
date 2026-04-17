import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import * as XLSX from "xlsx";
@Component({
  selector: "app-passenger-list",
  templateUrl: "./passenger-list.component.html",
  styleUrls: ["./passenger-list.component.scss"],
})
export class PassengerListComponent implements OnInit {
  loggedUser: any;
  packageDetails: any;
  passengerList: any;
  id: any;
  dtOptions: DataTables.Settings = {};
  userDetail: any = {};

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
        this.getPassenger();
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
                  positionClass: "toast-top-center",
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

  getPassenger() {
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      paging: false,
      ordering: false,
      // pagingType: "full_numbers",
      // pageLength: 10,
      columnDefs: [{ orderable: false, targets: [3] }],
      //serverSide: true,
      info: false,
      processing: true,
    };
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.get("package_booking/passenger/" + this.id).then(
      (result: any) => {
        if (result.package_details && result.data && result.data.length > 0) {
          this.packageDetails = result.package_details;
          this.passengerList = result.data;

          this.passengerList.forEach((passenger: any) => {
            if (passenger.booking_handle_by) {
              this.getUserDetails(passenger.booking_handle_by).then(
                (userFullName) => {
                  passenger.handledByName = userFullName;
                }
              );
            }
          });
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                // this.alertService.error(err.error[row].message, "", {
                //   progressBar: true,
                //   positionClass: "toast-top-center",
                // });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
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
                  positionClass: "toast-top-center",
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
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  itsSuperadminRole(): boolean {
    const allowedRoles = ["Super Admin"];
    return this.loggedUser.roles.some((role) =>
      allowedRoles.includes(role.name)
    );
  }

  getUserDetails(userId: number): Promise<string> {
    return new Promise((resolve, reject) => {
      this.rest.get("user/detail/" + userId).then(
        (result: any) => {
          const fullName = `${result.first_name} ${result.last_name}`;
          resolve(fullName);
        },
        (err) => {
          reject(err);
        }
      );
    });
  }

  deletePackageBooking(Id: number) {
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
      .then(
        function (value) {
          if (value && value.value) {
            this.rest.delete("package_booking/delete/" + Id).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.getPassenger();
              },
              (err) => {
                switch (err["status"]) {
                  case 300:
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center",
                        });
                      }
                    }
                    break;
                  case 401:
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center",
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
                          positionClass: "toast-top-center",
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
                          positionClass: "toast-top-center",
                        });
                      }
                    }
                    this.router.navigateByUrl("/");
                    break;
                }
              }
            );
          }
        }.bind(this),
        function (dismiss) {}
      );
  }

  exportToExcel(): void {
    const formattedData = this.passengerList.map(
      (passenger: any, index: number) => ({
        "Booking Handle By": passenger.handledByName || "",
        "Customer Name": passenger.customer_name || "",
        "Mobile No": passenger.mobile_no || "",
        "Booked Date": passenger.booking_date
          ? new Date(passenger.booking_date).toLocaleDateString("en-GB")
          : "",
        "Package Date": passenger.package_date
          ? new Date(passenger.package_date).toLocaleDateString("en-GB")
          : "",
        "Booked Couple Seats": passenger.couple_seat || 0,
        "Extra Adult Seat": passenger.extraadult_seat || 0,
        "Extra Child Seat": passenger.extrachild_seat || 0,
      })
    );

    // Get package details for the header row
    const packageCode = this.packageDetails?.package_code || "N/A";
    const packageName = this.packageDetails?.package_name || "N/A";

    // Create worksheet and add merged header row
    const ws: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet([
      [`Package Code: ${packageCode} | Package Name: ${packageName}`], // Merged header row
      [], // Blank row
      [
        "Booking Handle By",
        "Customer Name",
        "Mobile No",
        "Booked Date",
        "Package Date",
        "Booked Couple Seats",
        "Extra Adult Seat",
        "Extra Child Seat",
      ], // Table header row
    ]);

    // Merge the first row across all columns
    ws["!merges"] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 7 } }, // Merge across all columns
    ];

    // Append data rows, starting from row 4
    XLSX.utils.sheet_add_json(ws, formattedData, {
      origin: "A4",
      skipHeader: true,
    });

    // Apply column width settings
    ws["!cols"] = [
      { wch: 20 }, // Booking Handle By
      { wch: 20 }, // Customer Name
      { wch: 15 }, // Mobile No
      { wch: 15 }, // Booked Date
      { wch: 15 }, // Package Date
      { wch: 20 }, // Booked Couple Seats
      { wch: 20 }, // Extra Adult Seat
      { wch: 20 }, // Extra Child Seat
    ];

    // Create and save the workbook
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Passenger List");

    const fileName = `Package_${packageCode}_Passenger_List.xlsx`;
    XLSX.writeFile(wb, fileName);
  }
}
