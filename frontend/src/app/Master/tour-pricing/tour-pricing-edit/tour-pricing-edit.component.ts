import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-tour-pricing-edit",
  templateUrl: "./tour-pricing-edit.component.html",
  styleUrls: ["./tour-pricing-edit.component.scss"],
})
export class TourPricingEditComponent implements OnInit {
  TourData: any[];
  PricingTypeData: any[];
  editTourpricingForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editTourpricingForm = this.formBuilder.group({
      tour_id: [, Validators.required],
      pricing_type_id: [, Validators.required],
      price: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getPricingType();
        this.getTour();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("tourpricing/edit/" + this.id).then(
          (result: any) => {
            this.editTourpricingForm.patchValue(result);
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
                this.router.navigateByUrl("/tour-pricing/list");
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
    return this.editTourpricingForm.controls;
  }

  updateTourpricing() {
    this.submitted = true;
    if (this.editTourpricingForm.invalid) {
      return;
    }

    this.rest
      .update("tourpricing/update/" + this.id, this.editTourpricingForm.value)
      .then(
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
