import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
@Component({
  selector: "app-package-booking-detail",
  templateUrl: "./package-booking-detail.component.html",
  styleUrls: ["./package-booking-detail.component.scss"],
})
export class PackageBookingDetailComponent implements OnInit {
  packagebookingDetail: any;
  loggedUser: any;
  dtOptions: any;
  id: any;
  package_id: any;
  package_details: any;
  packageDetail: any;
  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });

        this.rest.edit("package_booking/detail/" + this.id).then(
          (result: any) => {
            this.packagebookingDetail = result;
            this.package_id = this.packagebookingDetail.package_id;
            this.rest
              .edit("package/detail/" + this.packagebookingDetail.package_id)
              .then(
                (result) => {
                  this.packageDetail = result;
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
                      this.router.navigateByUrl("/package/list");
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
                      this.router.navigateByUrl("/package/list");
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
                      this.router.navigateByUrl("/package/list");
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
                      positionClass: "toast-top-center",
                    });
                  }
                }
                this.router.navigateByUrl("/package/list");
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
                this.router.navigateByUrl("/package/list");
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
                this.router.navigateByUrl("/package/list");
                break;
            }
          }
        );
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
}
