import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";

declare var require: any;
const zipData: any = require("../../data/uszip.json");

import swal from "sweetalert2";

@Component({
  selector: "app-user-edit",
  templateUrl: "./user-edit.component.html",
  styleUrls: ["./user-edit.component.scss"]
})
export class UserEditComponent implements OnInit {
  rolesData: any;
  editUserForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  selectedFile: File = null;
  userDetail: any;
  apiUrl: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {
    this.apiUrl = rest.apiUrl;
  }

  ngOnInit() {
    this.editUserForm = this.formBuilder.group({
      id: [""],
      role: [null, Validators.required],
      first_name: ["", Validators.required],
      last_name: ["", Validators.required],
      phone: [""],
      selected_ministries: [null],
      selected_alert_ministries: [null],
      address: [""],
      city: [""],
      state: [""],
      zip: [""],
      country: [""],
      receipt_key: ["", Validators.required],
      is_active: [1]
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });

        this.rest.get("role/list").then(
          (result: any) => {
            this.rolesData = result;

            this.rest.edit("user/edit/" + this.id).then(
              (result: any) => {
                this.userDetail = result;
                if (result) {
                  if (result["role_id"]) {
                    result["role_id"] = parseInt(result["role_id"]);
                    // result['role_id'].forEach(childObj=> {
                    //     childObj = parseInt(childObj);
                    // });
                  } else {
                    result["role_id"] = null;
                  }

                  if (result["is_active"]) {
                    result["is_active"] = parseInt(result["is_active"]);
                  } else {
                    result["is_active"] = 0;
                  }
                }

                this.editUserForm.get("id").setValue(result["id"]);
                this.editUserForm.get("role").setValue(result["role_id"]);
                this.editUserForm
                  .get("first_name")
                  .setValue(result["first_name"]);
                this.editUserForm
                  .get("last_name")
                  .setValue(result["last_name"]);
                this.editUserForm.get("phone").setValue(result["phone"]);
                this.editUserForm
                  .get("receipt_key")
                  .setValue(result["receipt_key"]);
                this.editUserForm.get("address").setValue(result["address"]);
                this.editUserForm.get("city").setValue(result["city"]);
                this.editUserForm.get("state").setValue(result["state"]);
                this.editUserForm.get("zip").setValue(result["zip"]);
                this.editUserForm.get("country").setValue(result["country"]);
                this.editUserForm
                  .get("is_active")
                  .setValue(result["is_active"]);
              },
              (err) => {
                switch (err["status"]) {
                  case 300:
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center"
                        });
                      }
                    }
                    this.router.navigateByUrl("/user/list");
                    break;
                  case 401:
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center"
                        });
                      }
                    }
                    this.router.navigateByUrl("/user/list");
                    break;
                  case 422:
                    if (err.error) {
                      for (var row in err.error) {
                        this.alertService.error(err.error[row].message, "", {
                          progressBar: true,
                          positionClass: "toast-top-center"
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
                          positionClass: "toast-top-center"
                        });
                      }
                    }
                    this.router.navigateByUrl("/user/list");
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
                      positionClass: "toast-top-center"
                    });
                  }
                }
                this.router.navigateByUrl("/user/list");
                break;
              case 401:
                if (err.error) {
                  for (var row in err.error) {
                    this.alertService.error(err.error[row].message, "", {
                      progressBar: true,
                      positionClass: "toast-top-center"
                    });
                  }
                }
                this.router.navigateByUrl("/user/list");
                break;
              case 422:
                if (err.error) {
                  for (var row in err.error) {
                    this.alertService.error(err.error[row].message, "", {
                      progressBar: true,
                      positionClass: "toast-top-center"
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
                      positionClass: "toast-top-center"
                    });
                  }
                }
                this.router.navigateByUrl("/user/list");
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
                  positionClass: "toast-top-center"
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

  zipChanged() {
    if (this.editUserForm.get("zip").value) {
      zipData
        .filter(
          function (zip) {
            return zip.zip_code == this.editUserForm.get("zip").value;
          }.bind(this)
        )
        .map(
          function (el) {
            this.editUserForm.get("city").setValue(el.city);
            this.editUserForm.get("state").setValue(el.state);
          }.bind(this)
        );
    } else {
      this.editUserForm.get("city").setValue("");
      this.editUserForm.get("state").setValue("");
    }
  }

  get f() {
    return this.editUserForm.controls;
  }
  onFileSelect(event) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  updateUser() {
    this.submitted = true;
    if (this.editUserForm.invalid) {
      return;
    }

    const formData = new FormData();
    Object.keys(this.editUserForm.value).forEach((key) => {
      let value = this.editUserForm.value[key];
      if (typeof value === "boolean") {
        value = value ? 1 : 0;
      }
      formData.append(key, value);
    });

    if (this.selectedFile) {
      formData.append("logo", this.selectedFile, this.selectedFile.name);
    }

    this.rest.update("user/update/" + this.id, formData).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center"
        });
        this.router.navigateByUrl("/user/list");
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/user/list");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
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
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/user/list");
            break;
        }
      }
    );
  }
}
