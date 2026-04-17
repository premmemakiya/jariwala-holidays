import { Component, OnInit } from "@angular/core";
import { RestService } from "app/services/rest.service";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
@Component({
  selector: "app-city-create",
  templateUrl: "./city-create.component.html",
  styleUrls: ["./city-create.component.scss"],
})
export class CityCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addCityForm: FormGroup;
  stateData: any[];

  constructor(
    private rest: RestService,
    private router: Router,
    private alertService: ToastrService,
    private formBuilder: FormBuilder,
    private translate: TranslateService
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

    this.addCityForm = this.formBuilder.group({
      city: ["", Validators.required],
      state_id: [, Validators.required],
    });
  }

  get f() {
    return this.addCityForm.controls;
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

  addCity() {
    this.submitted = true;
    if (this.addCityForm.invalid) {
      return;
    }

    this.rest.create("city/create", this.addCityForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/city/list");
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
