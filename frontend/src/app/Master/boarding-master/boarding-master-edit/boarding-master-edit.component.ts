import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-boarding-master-edit",
  templateUrl: "./boarding-master-edit.component.html",
  styleUrls: ["./boarding-master-edit.component.scss"],
})
export class BoardingMasterEditComponent implements OnInit {
  editBording_masterForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  cityData: any[];
  stateData: any[];
  state_id: any;
  formData: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editBording_masterForm = this.formBuilder.group({
      id: [""],
      bording_name: ["", Validators.required],
      city_id: [],
      state_id: [],
      is_active: [],
    });

    this.editBording_masterForm
      .get("state_id")
      .valueChanges.subscribe((stateId) => {
        this.editBording_masterForm.get("city_id").reset(); // clear cityData array
      });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getState();
        this.getCityData();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("boardingmaster/edit/" + this.id).then(
          (result: any) => {
            this.editBording_masterForm.patchValue(result);
            this.formData = result;
            this.onloadGetCityData();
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
                this.router.navigateByUrl("/boarding-master/list");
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
                this.router.navigateByUrl("/boarding-master/list");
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
                this.router.navigateByUrl("/boarding-master/list");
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

  onloadGetCityData() {
    const state_id = this.formData.state_id;
    this.state_id = state_id;
    this.getCity();
  }
  getState() {
    this.rest.getDatatable("state", this.stateData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.stateData = result;
        } else if (result && Array.isArray(result.data)) {
          this.stateData = result.data;
        } else {
          this.stateData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/boarding-master/list");
            break;
          case 401:
            this.router.navigateByUrl("/boarding-master/list");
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
            this.router.navigateByUrl("/boarding-master/list");
            break;
        }
      }
    );
  }

  getCityData() {
    const state_id = this.editBording_masterForm.get("state_id").value;
    this.state_id = state_id;
    this.getCity();
  }
  getCity() {
    this.rest.get("city/editid/" + this.state_id).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.cityData = result;
        } else if (result && Array.isArray(result.data)) {
          this.cityData = result.data;
        } else {
          this.cityData = [];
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
            this.router.navigateByUrl("/boarding-master/list");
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
            this.router.navigateByUrl("/boarding-master/list");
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
            this.router.navigateByUrl("/boarding-master/list");
            break;
        }
      }
    );
  }

  get f() {
    return this.editBording_masterForm.controls;
  }

  updateBording_master() {
    this.submitted = true;
    if (this.editBording_masterForm.invalid) {
      return;
    }

    const is_active = this.editBording_masterForm.get("is_active").value
      ? 1
      : 0;

    // Set the is_active field in the form data
    this.editBording_masterForm.patchValue({ is_active });

    this.rest
      .update(
        "boardingmaster/update/" + this.id,
        this.editBording_masterForm.value
      )
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/boarding-master/list");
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
              this.router.navigateByUrl("/boarding-master/list");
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
              this.router.navigateByUrl("/boarding-master/list");
              break;
          }
        }
      );
  }
}
