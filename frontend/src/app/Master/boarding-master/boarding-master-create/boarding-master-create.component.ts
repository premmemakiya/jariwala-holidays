import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-boarding-master-create",
  templateUrl: "./boarding-master-create.component.html",
  styleUrls: ["./boarding-master-create.component.scss"],
})
export class BoardingMasterCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  cityData: any[];
  addBording_masterForm: FormGroup;
  stateData: any[];
  state_id: any;
  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getState();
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

    this.addBording_masterForm = this.formBuilder.group({
      bording_name: ["", Validators.required],
      city_id: [],
      state_id: [],
      is_active: [],
    });

    this.addBording_masterForm
      .get("state_id")
      .valueChanges.subscribe((stateId) => {
        this.addBording_masterForm.get("city_id").reset(); // clear cityData array
      });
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
            this.router.navigateByUrl("/bus/list");
            break;
          case 401:
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
            break;
        }
      }
    );
  }

  getCityData() {
    const state_id = this.addBording_masterForm.get("state_id").value;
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
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
            break;
        }
      }
    );
  }

  get f() {
    return this.addBording_masterForm.controls;
  }

  addBording_master() {
    this.submitted = true;
    if (this.addBording_masterForm.invalid) {
      return;
    }

    const is_active = this.addBording_masterForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.addBording_masterForm.patchValue({ is_active });

    this.rest
      .create("boardingmaster/create", this.addBording_masterForm.value)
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
