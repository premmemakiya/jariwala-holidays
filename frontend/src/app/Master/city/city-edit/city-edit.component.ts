import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
@Component({
  selector: "app-city-edit",
  templateUrl: "./city-edit.component.html",
  styleUrls: ["./city-edit.component.scss"],
})
export class CityEditComponent implements OnInit {
  editCityForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  result: any;
  stateData: any[];
  state_id: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editCityForm = this.formBuilder.group({
      id: [""],
      city: ["", Validators.required],
      state_id: [, Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getState();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
          this.rest.get("city/edit/" + this.id).then((result) => {
            this.editCityForm.patchValue(result);
          });
        });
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
  get f() {
    return this.editCityForm.controls;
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
            this.router.navigateByUrl("/city/list");
            break;
          case 401:
            this.router.navigateByUrl("/city/list");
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
            this.router.navigateByUrl("/city/list");
            break;
        }
      }
    );
  }

  updateCity() {
    this.submitted = true;
    if (this.editCityForm.invalid) {
      return;
    }

    this.rest.update("city/update/" + this.id, this.editCityForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/city/list");
        this.editCityForm.get("name").setValue(result["name"]);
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
            this.router.navigateByUrl("/city/list");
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
            this.router.navigateByUrl("/city/list");
            break;
        }
      }
    );
  }
}
