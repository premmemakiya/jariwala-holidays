import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";

import swal from "sweetalert2";

declare var require: any;
const zipData: any = require("../../data/uszip.json");

@Component({
  selector: "app-profile-edit",
  templateUrl: "./profile-edit.component.html",
  styleUrls: ["./profile-edit.component.scss"]
})
export class ProfileEditComponent implements OnInit {
  loggedUser: any;
  editProfileForm: FormGroup;
  submitted = false;
  apiUrl: any;
  selectedFile: File = null;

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
    this.editProfileForm = this.formBuilder.group({
      id: [""],
      first_name: ["", Validators.required],
      last_name: ["", Validators.required],
      phone: [""],
      receipt_key: ["", Validators.required],
      address: [""],
      zip: [""],
      city: [""],
      state: [""],
      country: [""]
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.rest.get("profile/edit").then(
          (result) => {
            this.editProfileForm
              .get("first_name")
              .setValue(result["first_name"]);
            this.editProfileForm.get("last_name").setValue(result["last_name"]);
            this.editProfileForm.get("phone").setValue(result["phone"]);
            this.editProfileForm
              .get("receipt_key")
              .setValue(result["receipt_key"]);
            this.editProfileForm.get("address").setValue(result["address"]);
            this.editProfileForm.get("city").setValue(result["city"]);
            this.editProfileForm.get("state").setValue(result["state"]);
            this.editProfileForm.get("zip").setValue(result["zip"]);
            this.editProfileForm.get("country").setValue(result["country"]);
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
                this.router.navigateByUrl("/user/profile");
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
                this.router.navigateByUrl("/user/profile");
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
                this.router.navigateByUrl("/user/profile");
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
    if (this.editProfileForm.get("zip").value) {
      zipData
        .filter(
          function (zip) {
            return zip.zip_code == this.editProfileForm.get("zip").value;
          }.bind(this)
        )
        .map(
          function (el) {
            this.editProfileForm.get("city").setValue(el.city);
            this.editProfileForm.get("state").setValue(el.state);
          }.bind(this)
        );
    } else {
      this.editProfileForm.get("city").setValue("");
      this.editProfileForm.get("state").setValue("");
    }
  }

  get f() {
    return this.editProfileForm.controls;
  }
  onFileSelect(event) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  updatProfile() {
    this.submitted = true;
    if (this.editProfileForm.invalid) {
      return;
    }

    const formData = new FormData();
    Object.keys(this.editProfileForm.value).forEach((key) => {
      formData.append(key, this.editProfileForm.value[key]);
    });

    if (this.selectedFile) {
      formData.append("logo", this.selectedFile, this.selectedFile.name);
    }

    this.rest.dataWithFile("profile/update", formData).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center"
        });
        if (result.user && result.user.logo) {
          this.rest.logoUpdate.next(result.user.logo);
        }
        this.router.navigateByUrl("/user/profile");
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
            this.router.navigateByUrl("/user/profile");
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
            this.router.navigateByUrl("/user/profile");
            break;
        }
      }
    );
  }
}
