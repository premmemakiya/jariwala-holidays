import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../services/rest.service";
import { ToastrService } from "ngx-toastr";

declare var require: any;
const zipData: any = require("../../data/uszip.json");

import swal from "sweetalert2";

@Component({
  selector: "app-user-create",
  templateUrl: "./user-create.component.html",
  styleUrls: ["./user-create.component.scss"]
})
export class UserCreateComponent implements OnInit {
  rolesData: any;
  addUserForm: FormGroup;
  submitted = false;
  loggedUser: any;
  selectedFile: File = null;

  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getRoles();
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

    this.addUserForm = this.formBuilder.group({
      role: [null, Validators.required],
      first_name: ["", Validators.required],
      last_name: ["", Validators.required],
      username: ["", Validators.required],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.minLength(6), Validators.required]],
      phone: [""],
      // phone: ['',[ Validators.minLength(10), Validators.maxLength(10), Validators.required ]],
      address: [""],
      city: [""],
      state: [""],
      zip: [""],
      country: [""],
      receipt_key: ["", Validators.required],
      is_active: [1]
    });
  }

  getRoles() {
    this.rest.get("role/list").then(
      (result) => {
        this.rolesData = result;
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
                  positionClass: "toast-top-center"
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

  zipChanged() {
    if (this.addUserForm.get("zip").value) {
      zipData
        .filter(
          function (zip) {
            return zip.zip_code == this.addUserForm.get("zip").value;
          }.bind(this)
        )
        .map(
          function (el) {
            this.addUserForm.get("city").setValue(el.city);
            this.addUserForm.get("state").setValue(el.state);
          }.bind(this)
        );
    } else {
      this.addUserForm.get("city").setValue("");
      this.addUserForm.get("state").setValue("");
    }
  }

  get f() {
    return this.addUserForm.controls;
  }
  onFileSelect(event) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  addUser() {
    this.submitted = true;
    if (this.addUserForm.invalid) {
      return;
    }

    const formData = new FormData();
    Object.keys(this.addUserForm.value).forEach((key) => {
      let value = this.addUserForm.value[key];
      if (typeof value === "boolean") {
        value = value ? 1 : 0;
      }
      formData.append(key, value);
    });

    if (this.selectedFile) {
      formData.append("logo", this.selectedFile, this.selectedFile.name);
    }

    this.rest.dataWithFile("user/create", formData).then(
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
