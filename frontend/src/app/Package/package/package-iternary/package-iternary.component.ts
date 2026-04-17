import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { TranslateService } from "@ngx-translate/core";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
@Component({
  selector: "app-package-iternary",
  templateUrl: "./package-iternary.component.html",
  styleUrls: ["./package-iternary.component.scss"],
})
export class PackageIternaryComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addPackageiternaryForm: FormGroup;
  id: any;
  cityData: any;
  hotelData: any[];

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
        this.getIternaryValue();
        this.getCity();
        this.getHotel();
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

    this.addPackageiternaryForm = this.formBuilder.group({
      iternary: this.formBuilder.array([this.addActivityControls()]),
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
            this.router.navigateByUrl("/package/list");
            break;
          case 401:
            this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }

  getHotel() {
    this.rest.getDatatable("hotelmanagement", this.hotelData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.hotelData = result;
        } else if (result && Array.isArray(result.data)) {
          this.hotelData = result.data;
        } else {
          this.hotelData = [];
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            this.router.navigateByUrl("/package/list");
            break;
          case 401:
            this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }

  getIternaryValue() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("packageiternary/" + this.id).then(
      (result: any) => {
        if (result.length > 0) {
          this.addPackageiternaryForm = this.formBuilder.group({
            iternary: this.formBuilder.array([]),
          });
        }
        const iternaryControl = this.addPackageiternaryForm.get(
          "iternary"
        ) as FormArray;
        for (const iternary of result) {
          iternaryControl.push(this.addActivityControls(iternary));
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
            this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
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
            this.router.navigateByUrl("/package/list");
            break;
        }
      }
    );
  }

  addActivityControls(initialValues: any = null) {
    return this.formBuilder.group({
      id: [initialValues ? initialValues.id : ""],
      package_id: [initialValues ? initialValues.package_id : ""],
      day_no: [initialValues ? initialValues.day_no : "", Validators.required],
      place: [initialValues ? initialValues.place : "", Validators.required],
      iternary: [
        initialValues ? initialValues.iternary : "",
        Validators.required,
      ],
      hotel_name: [initialValues ? initialValues.hotel_name : ""],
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
    const control = this.addPackageiternaryForm.get("iternary") as FormArray;
    control.push(this.addActivityControls());
  }

  removeActivity(i: number) {
    const control = this.addPackageiternaryForm.get("iternary") as FormArray;
    if (control.length > 1) {
      control.removeAt(i);
    }
  }

  get f() {
    return this.addPackageiternaryForm.controls;
  }

  additernary() {
    this.submitted = true;
    if (this.addPackageiternaryForm.invalid) {
      return;
    }

    const iternaryControl = this.addPackageiternaryForm.get(
      "iternary"
    ) as FormArray;

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    iternaryControl.controls.forEach((control) => {
      control.patchValue({
        package_id: this.id,
      });
    });

    this.rest
      .update("update/iternary/" + this.id, this.addPackageiternaryForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/package/list");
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
              this.router.navigateByUrl("/package/list");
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
              this.router.navigateByUrl("/package/list");
              break;
          }
        }
      );
  }
}
