import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { TranslateService } from "@ngx-translate/core";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-tour-itinerary",
  templateUrl: "./tour-itinerary.component.html",
  styleUrls: ["./tour-itinerary.component.scss"],
})
export class TourItineraryComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addTouriternaryForm: FormGroup;
  TourNoData: any;
  id: any;
  cityData: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTourIternaryValue();
        this.getCity();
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

    this.addTouriternaryForm = this.formBuilder.group({
      touriternary: this.formBuilder.array([this.addActivityControls()]),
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
            this.router.navigateByUrl("/hotel/list");
            break;
          case 401:
            this.router.navigateByUrl("/hotel/list");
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
            this.router.navigateByUrl("/hotel/list");
            break;
        }
      }
    );
  }

  getTourIternaryValue() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("touriternary/" + this.id).then(
      (result: any) => {
        if (result.length > 0) {
          this.addTouriternaryForm = this.formBuilder.group({
            touriternary: this.formBuilder.array([]),
          });
        }
        const iternaryControl = this.addTouriternaryForm.get(
          "touriternary"
        ) as FormArray;
        for (const touriternary of result) {
          iternaryControl.push(this.addActivityControls(touriternary));
        }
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  addActivityControls(initialValues: any = null) {
    return this.formBuilder.group({
      id: [initialValues ? initialValues.id : ""],
      tour_id: [initialValues ? initialValues.tour_id : ""],
      day_no: [initialValues ? initialValues.day_no : "", Validators.required],
      tour_place: [
        initialValues ? initialValues.tour_place : "",
        Validators.required,
      ],
      iternary: [
        initialValues ? initialValues.iternary : "",
        Validators.required,
      ],
      night_hold: [
        initialValues ? initialValues.night_hold : "",
        Validators.required,
      ],
      index_no: [
        initialValues ? initialValues.index_no : "",
        Validators.required,
      ],
    });
  }

  addNewActivity() {
    const control = this.addTouriternaryForm.get("touriternary") as FormArray;
    control.push(this.addActivityControls());
  }

  removeActivity(i: number) {
    const control = this.addTouriternaryForm.get("touriternary") as FormArray;
    if (control.length > 1) {
      control.removeAt(i);
    }
  }

  get f() {
    return this.addTouriternaryForm.controls;
  }

  addTouriternary() {
    this.submitted = true;
    if (this.addTouriternaryForm.invalid) {
      return;
    }

    const iternaryControl = this.addTouriternaryForm.get(
      "touriternary"
    ) as FormArray;

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    iternaryControl.controls.forEach((control) => {
      control.patchValue({
        tour_id: this.id,
      });
    });

    this.rest
      .update(
        "touriternary/update/iternary/" + this.id,
        this.addTouriternaryForm.value
      )
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/tour/list");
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
              this.router.navigateByUrl("/tour/list");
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
              this.router.navigateByUrl("/tour/list");
              break;
          }
        }
      );
  }
}
