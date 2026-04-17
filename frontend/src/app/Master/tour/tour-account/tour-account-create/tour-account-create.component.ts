import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, FormArray, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import swal from "sweetalert2";

@Component({
  selector: "app-tour-account-create",
  templateUrl: "./tour-account-create.component.html",
  styleUrls: ["./tour-account-create.component.scss"],
})
export class TourAccountCreateComponent implements OnInit {
  loggedUser: any;
  tourmanagement: any;
  submitted = false;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  closeResult: string;
  id: any;
  TourData: any;
  tour_name: any;
  touraccount: any;
  addTouraccountForm: FormGroup;
  transactionTypeData: any[];
  credit: number = 0;
  debit: number = 0;
  tourdatesDetails: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTourValue();
        this.getTransactionTypeData();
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

    this.addTouraccountForm = this.formBuilder.group({
      id: [""],
      date: [, Validators.required],
      transaction_type: [, Validators.required],
      tour_date_id: [],
      amount: ["", Validators.required],
      remark: [, Validators.required],
    });
  }

  get f() {
    return this.addTouraccountForm.controls;
  }

  getTransactionTypeData() {
    this.rest.getDatatable("transactiontype", this.transactionTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.transactionTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.transactionTypeData = result.data;
        } else {
          this.transactionTypeData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/tour/list");
            break;
          case 401:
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  getTourValue() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.edit("tourdates/detail/" + this.id).then(
      (result: any) => {
        this.tourdatesDetails = result;
        this.rest.edit("tourmanagement/edit/" + result.tour_id).then(
          (result) => {
            this.TourData = result;
            this.tour_name = this.TourData.tour_name;
            this.getAllTourAccount();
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

  showTable: boolean = true;

  getAllTourAccount() {
    this.dtOptions = {
      searching: false,
      lengthChange: false,
      pagingType: "full_numbers",
      pageLength: 10,
      columnDefs: [{ orderable: false, targets: [4] }],
      //serverSide: true,
      processing: true,
    };

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("touraccount/tour/" + this.id).then(
      (result: any) => {
        this.touraccount = result;

        this.touraccount.forEach((entry) => {
          const transactionType = this.transactionTypeData.find(
            (transaction) =>
              transaction.transaction_name === entry.transaction_type
          );

          if (transactionType) {
            if (transactionType.cr_dr === "Cr") {
              // Credit transaction
              entry.creditAmount = entry.amount;
              entry.debitAmount = null;
            } else if (transactionType.cr_dr === "Dr") {
              // Debit transaction
              entry.creditAmount = null;
              entry.debitAmount = entry.amount;
            } else {
              console.error("Invalid cr_dr value for entry:", entry);
              return;
            }
          } else {
            console.error("Transaction type not found for entry:", entry);
            return;
          }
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
  }

  changedSearchItem() {
    this.getAllTourAccount();
  }

  deleteTourAccount(tourAccountId: number) {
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
            this.rest.delete("touraccount/delete/" + tourAccountId).then(
              (result: any) => {
                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
                this.getAllTourAccount();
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

  editTourAccount(tourAccountId: number) {
    this.rest.edit("touraccount/edit/" + tourAccountId).then(
      (result: any) => {
        this.addTouraccountForm.patchValue(result);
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

  addTourAccount() {
    this.submitted = true;
    if (this.addTouraccountForm.invalid) {
      return;
    }

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.addTouraccountForm.get("tour_date_id").setValue(this.id);

    this.rest
      .create("touraccount/createupdate", this.addTouraccountForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.addTouraccountForm = this.formBuilder.group({
            id: [""],
            date: [""],
            transaction_type: [,],
            tour_date_id: [""],
            amount: [""],
            remark: [""],
          });
          this.getAllTourAccount();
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
}
