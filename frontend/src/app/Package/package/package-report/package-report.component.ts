import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";

@Component({
  selector: "app-package-report",
  templateUrl: "./package-report.component.html",
  styleUrls: ["./package-report.component.scss"],
})
export class PackageReportComponent implements OnInit {
  loggedUser: any;
  packageDetails: any;
  passengerList: any;
  id: any;
  dtOptions: DataTables.Settings = {};
  userDetail: any = {};
  packageData: any;
  originalPassengerList: any; // Store original passenger list
  searchText: string = "";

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
        this.getPackageData();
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

  getPackageData() {
    this.rest.getDatatable("package-data", this.packageData).then(
      (result: any) => {
        if (result.data && result.data.length > 0) {
          this.packageData = result.data;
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

  getPassenger(data) {
    this.passengerList = "";
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      paging: false,
      ordering: false,
      // pagingType: "full_numbers",
      // pageLength: 10,
      columnDefs: [{ orderable: false, targets: [4] }],
      //serverSide: true,
      info: false,
      processing: true,
    };
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.get("package_booking/passenger/" + data.package_id).then(
      (result: any) => {
        if (result.package_details && result.data && result.data.length > 0) {
          this.packageDetails = result.package_details;
          this.passengerList = result.data;
          this.originalPassengerList = [...result.data];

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
  filterDetails() {
    if (this.searchText.trim() === "") {
      this.passengerList = [...this.originalPassengerList];
    } else {
      this.passengerList = this.originalPassengerList.filter((passenger) =>
        passenger.customer_name
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
      );
    }
  }
}
