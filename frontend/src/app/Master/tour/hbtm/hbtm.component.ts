import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal,
} from "@ng-bootstrap/ng-bootstrap";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-hbtm",
  templateUrl: "./hbtm.component.html",
  styleUrls: ["./hbtm.component.scss"],
})
export class HbtmComponent implements OnInit {
  loggedUser: any;
  passenger_list: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  tourDetail: any;
  id: any;
  tour_number: any;
  tourRouteData: any;
  branchmanagement: any;
  city: any;
  deptPlace: any;
  tour_manager: any;
  tour_managerResult: any;
  cook: any;
  cookResult: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService,
    private formBuilder: FormBuilder
  ) {
    this.searchItem = "";
    this.deptPlace = "";
  }
  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTourData();
        this.getAllBranch();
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

  showTable: boolean = true;
  getTourData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("tourmanagement/detail/" + this.id).then(
      (result) => {
        this.tourDetail = result;
        this.tour_manager = this.tourDetail.tour_manager;
        if (this.tour_manager == 0) {
          this.tour_manager = "";
        } else {
          this.rest
            .get("tourmanager/edit/" + this.tour_manager)
            .then((result) => {
              this.tour_managerResult = result;
              this.tour_manager = this.tour_managerResult.name;
            });
        }
        this.cook = this.tourDetail.cook;
        if (this.cook == 0) {
          this.cook = "";
        } else {
          this.rest.get("cook/edit/" + this.cook).then((result) => {
            this.cookResult = result;
            this.cook = this.cookResult.name;
          });
        }
        this.tour_number = this.tourDetail.tour_number;
        this.dtOptions = {
          searching: false,
          lengthChange: false,
          paging: false,
          ordering: false,
          // pagingType: "full_numbers",
          // pageLength: 10,
          //columnDefs: [{ orderable: false, targets: [7] }],
          //serverSide: true,
          info: false,
          processing: true,
        };
        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });

        this.rest.edit("tourroute/" + this.id).then(
          (result: any) => {
            this.tourRouteData = result;
            this.tourRouteData.sort((a, b) => {
              const dateA = new Date(a.date).getTime();
              const dateB = new Date(b.date).getTime();
              return dateA - dateB; // Ascending order
            });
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
                this.router.navigateByUrl("/tour/list");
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
                this.router.navigateByUrl("/tour/list");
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
                  positionClass: "toast-top-center",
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
                  positionClass: "toast-top-center",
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  getAllBranch() {
    this.rest.getDatatable("branchmanagement", this.branchmanagement).then(
      (result: any) => {
        if ((result.length = 0)) {
          this.deptPlace = "";
        } else {
          if (result.data && result.data.length > 0) {
            this.branchmanagement = result.data;

            let uniqueCities = new Set<string>();

            const cityPromises = this.branchmanagement.map((branch) => {
              return this.rest
                .edit("city/edit/" + branch.city_id)
                .then((cityResult: any) => {
                  if (cityResult.city) {
                    uniqueCities.add(cityResult.city);
                  }
                });
            });

            Promise.all(cityPromises).then(() => {
              this.deptPlace = Array.from(uniqueCities).join(", ");
            });
          }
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
}
