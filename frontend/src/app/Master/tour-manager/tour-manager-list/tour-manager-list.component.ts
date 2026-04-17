import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal,
} from "@ng-bootstrap/ng-bootstrap";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-tour-manager-list",
  templateUrl: "./tour-manager-list.component.html",
  styleUrls: ["./tour-manager-list.component.scss"],
})
export class TourManagerListComponent implements OnInit {
  tourmanager: any;
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private translate: TranslateService
  ) {
    this.searchItem = "";
  }

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.loadAllManager();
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
  loadAllManager() {
    this.showTable = false;
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      // paging:false,
      //info:false,
      pagingType: "full_numbers",
      pageLength: 10,
      columnDefs: [{ orderable: false, targets: [2] }],

      serverSide: true,
      processing: true,
      ajax: (dataTablesParameters: any, callback) => {
        if (this.searchItem) {
          dataTablesParameters.search.value = this.searchItem;
        } else {
          dataTablesParameters.search.value = "";
        }

        this.rest.getDatatable("tourmanager", dataTablesParameters).then(
          (result: any) => {
            if (result.data && result.data.length > 0) {
              this.tourmanager = result.data;
            }
            callback({
              recordsTotal: result.total,
              recordsFiltered: result.total,
              data: [],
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
      },
    };

    setTimeout(() => {
      this.showTable = true;
    }, 10);
  }
  changedSearchItem() {
    this.loadAllManager();
  }

  changeStatus(event, data) {
    if (event.target.checked === data.is_active) return;

    this.rest
      .create("tourmanager-status", {
        status: event.target.checked,
        id: data.id,
      })
      .then(
        (result) => {
          this.alertService.success(result["message"]);
          this.loadAllManager();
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

  deleteTourmanager(TourmanagerId: number) {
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
            this.rest.delete("tourmanager/delete/" + TourmanagerId).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.loadAllManager();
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
}
