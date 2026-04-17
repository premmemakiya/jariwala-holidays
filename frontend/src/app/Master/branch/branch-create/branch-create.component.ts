import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";
@Component({
  selector: "app-branch-create",
  templateUrl: "./branch-create.component.html",
  styleUrls: ["./branch-create.component.scss"],
})
export class BranchCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  cityData: any[];
  addBranchForm: FormGroup;
  lastuserid: any;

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
        this.getCity();
        this.getlastuserid();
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

    this.addBranchForm = this.formBuilder.group({
      branch_name: ["", Validators.required],
      city_id: [, Validators.required],
      phone: [""],
      email: ["", Validators.required, Validators.email],
      mobile: [""],
      contact_person: ["", Validators.required],
      address: [""],
      // is_active: [],
      username: ["", Validators.required],
      password: ["", [Validators.minLength(6), Validators.required]],
      first_name: [""],
      last_name: [""],
      role: ["4"],
      user_id: [""],
      opening_balance: [""],
      receipt_key: [""],
    });
  }

  getCity() {
    this.rest.getDatatable("city", this.cityData).then(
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
            this.router.navigateByUrl("/branch/list");
            break;
          case 401:
            this.router.navigateByUrl("/branch/list");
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
            this.router.navigateByUrl("/branch/list");
            break;
        }
      }
    );
  }

  getlastuserid() {
    this.rest.get("user/getlastid").then(
      (result) => {
        this.lastuserid = result;
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/user/list");
            break;
          case 401:
            this.router.navigateByUrl("/user/list");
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
            this.router.navigateByUrl("/user/list");
            break;
        }
      }
    );
  }

  get f() {
    return this.addBranchForm.controls;
  }

  addBranch() {
    this.submitted = true;
    if (this.addBranchForm.invalid) {
      return;
    }

    // const is_active = this.addBranchForm.get("is_active").value ? 1 : 0;

    // // Set the is_active field in the form data
    // this.addBranchForm.patchValue({ is_active });

    this.addBranchForm
      .get("first_name")
      .setValue(this.addBranchForm.get("branch_name").value);
    this.addBranchForm
      .get("last_name")
      .setValue(this.addBranchForm.get("contact_person").value);
    this.addBranchForm.get("user_id").setValue(this.lastuserid.userId);

    this.rest
      .create("branchmanagement/createbranchuser", this.addBranchForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/branch/list");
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
              this.router.navigateByUrl("/branch/list");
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
              this.router.navigateByUrl("/branch/list");
              break;
          }
        }
      );
  }
}
