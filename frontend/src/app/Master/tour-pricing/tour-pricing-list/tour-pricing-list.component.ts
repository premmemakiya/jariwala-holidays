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
  selector: "app-tour-pricing-list",
  templateUrl: "./tour-pricing-list.component.html",
  styleUrls: ["./tour-pricing-list.component.scss"],
})
export class TourPricingListComponent implements OnInit {
  tourpricing: any;
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  closeResult: string;
  tour: any[];
  pricing_type: any[] = [];

  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {
    this.searchItem = "";
  }

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getAllTourpricing();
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

  getAllTourpricing() {
    this.showTable = false;
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      pagingType: "full_numbers",
      pageLength: 10,
      columnDefs: [{ orderable: false, targets: [3] }],
      // order: [[ 0, 'desc' ]],
      // dom: 'Blfrtip',
      // buttons: [
      //     // { extend: 'colvis', text: 'Columns', columns: [0, 1, 2] },
      //     // { extend: 'copy', text: 'Copy' },
      //     // { extend: 'print', text: 'Print', title: 'Users' },
      //     { extend: 'csv', text: '<i class="fa fa-file-text-o"></i> Export As CSV', title: 'Users', className: 'btn btn-raised mr-1 btn-primary' },
      //     { extend: 'excel', text: '<i class="fa fa-file-excel-o"></i> Export As Excel', title: 'Users', className: 'btn btn-raised mr-1 btn-info' },
      //     { extend: 'pdf', text: '<i class="fa fa-file-pdf-o"></i> Export As PDF', title: 'Users', className: 'btn btn-raised mr-1 btn-danger' }
      // ]
      serverSide: true,
      processing: true,
      ajax: (dataTablesParameters: any, callback) => {
        if (this.searchItem) {
          dataTablesParameters.search.value = this.searchItem;
        } else {
          dataTablesParameters.search.value = "";
        }

        this.rest.getDatatable("tourpricingId", dataTablesParameters).then(
          (result: any) => {
            if (result.data && result.data.length > 0) {
              this.tourpricing = result.data;

              // const pricing_type_id = this.tourpricing.map(
              //   (item) => item.pricing_type_id
              // );
              // const tour_id = this.tourpricing.map((item) => item.tour_id);
              // this.rest
              //   .get("pricingtype/edit/" + pricing_type_id)
              //   .then((result: any) => {
              //     this.pricing_type = result;

              //   });
              // this.rest
              //   .get("tourmanagement/edit/" + tour_id)
              //   .then((result: any) => {
              //     this.tour = result;
              //   });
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
    this.getAllTourpricing();
  }

  deleteTourpricing(tourpricingId: number) {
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
            this.rest.delete("tourpricing/delete/" + tourpricingId).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.getAllTourpricing();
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
