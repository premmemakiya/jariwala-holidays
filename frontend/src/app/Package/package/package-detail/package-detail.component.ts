import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-package-detail",
  templateUrl: "./package-detail.component.html",
  styleUrls: ["./package-detail.component.scss"],
})
export class PackageDetailComponent implements OnInit {
  packageDetail: any;
  loggedUser: any;
  dtOptions: any;
  id: any;
  terms_details: any;
  termDetails: unknown;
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

        this.rest.edit("package/detail/" + this.id).then(
          (result) => {
            this.packageDetail = result;
            if (this.packageDetail.package_terms != null) {
              this.rest
                .edit("terms/detail/" + this.packageDetail.package_terms)
                .then(
                  (result) => {
                    this.termDetails = result;
                  },
                  (err) => {
                    switch (err["status"]) {
                      case 300:
                        if (err.error) {
                          for (var row in err.error) {
                            this.alertService.error(
                              err.error[row].message,
                              "",
                              {
                                progressBar: true,
                                positionClass: "toast-top-center",
                              }
                            );
                          }
                        }
                        this.router.navigateByUrl("/package/list");
                        break;
                      case 401:
                        if (err.error) {
                          for (var row in err.error) {
                            this.alertService.error(
                              err.error[row].message,
                              "",
                              {
                                progressBar: true,
                                positionClass: "toast-top-center",
                              }
                            );
                          }
                        }
                        this.router.navigateByUrl("/package/list");
                        break;
                      case 422:
                        if (err.error) {
                          for (var row in err.error) {
                            this.alertService.error(
                              err.error[row].message,
                              "",
                              {
                                progressBar: true,
                                positionClass: "toast-top-center",
                              }
                            );
                          }
                        }
                        this.router.navigateByUrl("/login");
                        break;
                      default:
                        if (err.error) {
                          for (var row in err.error) {
                            this.alertService.error(
                              err.error[row].message,
                              "",
                              {
                                progressBar: true,
                                positionClass: "toast-top-center",
                              }
                            );
                          }
                        }
                        this.router.navigateByUrl("/package/list");
                        break;
                    }
                  }
                );
            }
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
