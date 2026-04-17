import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-pricing-type-edit",
  templateUrl: "./pricing-type-edit.component.html",
  styleUrls: ["./pricing-type-edit.component.scss"],
})
export class PricingTypeEditComponent implements OnInit {
  editPricingTypeForm: FormGroup;
  submitted = false;
  loggedUser: any;
  pricing_type_id: any;
  result: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editPricingTypeForm = this.formBuilder.group({
      pricing_type_id: [""],
      name: ["", Validators.required],
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;

        this.route.params.subscribe((params) => {
          this.pricing_type_id = +params["id"];
          this.rest
            .get("pricingtype/edit/" + this.pricing_type_id)
            .then((result) => {
              this.editPricingTypeForm.patchValue(result);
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
    return this.editPricingTypeForm.controls;
  }

  updatePricingType() {
    this.submitted = true;
    if (this.editPricingTypeForm.invalid) {
      return;
    }

    this.rest
      .update(
        "pricingtype/update/" + this.pricing_type_id,
        this.editPricingTypeForm.value
      )
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/pricing-type/list");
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
              this.router.navigateByUrl("/pricing-type/list");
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
              this.router.navigateByUrl("/pricing-type/list");
              break;
          }
        }
      );
  }
}
