import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";

import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-tour-pricing-create",
  templateUrl: "./tour-pricing-create.component.html",
  styleUrls: ["./tour-pricing-create.component.scss"],
})
export class TourPricingCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  TourData: any[];
  PricingTypeData: any[];
  addTourpricingForm: FormGroup;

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
        this.getPricingType();
        this.getTour();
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

    this.addTourpricingForm = this.formBuilder.group({
      tour_id: [, Validators.required],
      pricing_type_id: [, Validators.required],
      price: ["", Validators.required],
    });
  }

  getPricingType() {
    this.rest.getDatatable("pricingtype", this.PricingTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.PricingTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.PricingTypeData = result.data;
        } else {
          this.PricingTypeData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/tour-pricing/list");
            break;
          case 401:
            this.router.navigateByUrl("/tour-pricing/list");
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
            this.router.navigateByUrl("/tour-pricing/list");
            break;
        }
      }
    );
  }

  getTour() {
    this.rest.getDatatable("tourmanagement", this.TourData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.TourData = result;
        } else if (result && Array.isArray(result.data)) {
          this.TourData = result.data;
        } else {
          this.TourData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/tour-pricing/list");
            break;
          case 401:
            this.router.navigateByUrl("/tour-pricing/list");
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
            this.router.navigateByUrl("/tour-pricing/list");
            break;
        }
      }
    );
  }

  get f() {
    return this.addTourpricingForm.controls;
  }

  addTourpricing() {
    this.submitted = true;
    if (this.addTourpricingForm.invalid) {
      return;
    }

    this.rest.create("tourpricing/create", this.addTourpricingForm.value).then(
      (result: any) => {
        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center",
        });
        this.router.navigateByUrl("/tour-pricing/list");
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
            this.router.navigateByUrl("/tour-pricing/list");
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
            this.router.navigateByUrl("/tour-pricing/list");
            break;
        }
      }
    );
  }
}
