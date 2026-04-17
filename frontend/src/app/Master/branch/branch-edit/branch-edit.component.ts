import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
@Component({
  selector: "app-branch-edit",
  templateUrl: "./branch-edit.component.html",
  styleUrls: ["./branch-edit.component.scss"],
})
export class BranchEditComponent implements OnInit {
  editBranchForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  cityData: any[];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit() {
    this.editBranchForm = this.formBuilder.group({
      id: [""],
      branch_name: ["", Validators.required],
      city_id: [, Validators.required],
      phone: [""],
      email: ["", Validators.required, Validators.email],
      mobile: [""],
      contact_person: ["", Validators.required],
      address: [""],
      opening_balance: [""],
      //is_active: [],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getCity();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("branchmanagement/edit/" + this.id).then(
          (result: any) => {
            this.editBranchForm.patchValue(result);

            // this.editBranchForm.get("id").setValue(result["id"]);
            // this.editBranchForm
            //   .get("branch_name")
            //   .setValue(result["branch_name"]);
            // this.editBranchForm.get("address").setValue(result["address"]);
            // this.editBranchForm
            //   .get("contact_person")
            //   .setValue(result["contact_person"]);
            // this.editBranchForm.get("email").setValue(result["email"]);
            // this.editBranchForm.get("mobile").setValue(result["mobile"]);
            // this.editBranchForm.get("phone").setValue(result["phone"]);
            //  this.editBranchForm.get("city_id").setValue(result["city_id"]);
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
                this.router.navigateByUrl("/branch/list");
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

  get f() {
    return this.editBranchForm.controls;
  }

  updateBranch() {
    this.submitted = true;
    if (this.editBranchForm.invalid) {
      return;
    }

    // const is_active = this.editBranchForm.get("is_active").value ? 1 : 0;

    // // Set the is_active field in the form data
    // this.editBranchForm.patchValue({ is_active });

    this.rest
      .update("branchmanagement/update/" + this.id, this.editBranchForm.value)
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
