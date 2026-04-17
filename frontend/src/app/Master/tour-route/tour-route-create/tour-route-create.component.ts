import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, FormArray, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";

import swal from "sweetalert2";

@Component({
  selector: "app-tour-route-create",
  templateUrl: "./tour-route-create.component.html",
  styleUrls: ["./tour-route-create.component.scss"],
})
export class TourRouteCreateComponent implements OnInit {
  loggedUser: any;
  addTourRouteForm: FormGroup;
  hotelData: any[];
  submitted = false;
  TourData: any;
  id: any;
  tour_number: any;
  tour_name: any;
  routeData: any;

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
        this.getHotel();
        this.getTourValue();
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
    this.addTourRouteForm = this.formBuilder.group({
      tourroutes: this.formBuilder.array([this.addActivityControls()]),
    });
  }

  addActivityControls(initialValues: any = null) {
    return this.formBuilder.group({
      id: [initialValues ? initialValues.id : ""],
      tour_no: [initialValues ? initialValues.tour_no : ""],
      tour_name: [initialValues ? initialValues.tour_name : ""],
      route_name: [
        initialValues ? initialValues.route_name : "",
        Validators.required,
      ],
      date: [initialValues ? initialValues.date : "", Validators.required],
      place: [initialValues ? initialValues.place : "", Validators.required],
      hotel_name: [initialValues ? initialValues.hotel_name : ""],
      contact_person: [
        initialValues ? initialValues.contact_person : "",
        Validators.required,
      ],
      contact_no: [
        initialValues ? initialValues.contact_no : "",
        Validators.required,
      ],
      total_room: [initialValues ? initialValues.total_room : ""],
      total_night_halt: [initialValues ? initialValues.total_night_halt : ""],
    });
  }

  get f() {
    return this.addTourRouteForm.controls;
  }

  addNewActivity() {
    const control = <FormArray>this.addTourRouteForm.controls["tourroutes"];
    control.push(this.addActivityControls());
  }

  removeActivity(i: number) {
    const control = <FormArray>this.addTourRouteForm.controls["tourroutes"];
    if (control.length > 1) {
      control.removeAt(i);
    }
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
            this.router.navigateByUrl("/tour/list");
            break;
          case 401:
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
            this.router.navigateByUrl("/tour/list");
            break;
        }
      }
    );
  }

  getTourValue() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("tourroute/" + this.id).then(
      (result: any) => {
        this.addTourRouteForm = this.formBuilder.group({
          tourroutes: this.formBuilder.array([]),
        });

        const tourRoutesControl = this.addTourRouteForm.get(
          "tourroutes"
        ) as FormArray;

        if (result.length > 0) {
          for (const tourRoute of result) {
            tourRoutesControl.push(this.addActivityControls(tourRoute));
          }
        } else if (this.routeData && this.routeData.length > 0) {
          this.routeData.forEach((route: any) => {
            const newControl = this.addActivityControls({
              route_name: route.route_name,
              place: route.route_name,
              hotel_name: route.hotel,
              total_night_halt: route.total_night_halt,
            });
            tourRoutesControl.push(newControl);
          });
        } else {
          tourRoutesControl.push(this.addActivityControls());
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

  updateTourroute() {
    this.submitted = true;
    if (this.addTourRouteForm.invalid) {
      return;
    }

    const tourRoutesControl = this.addTourRouteForm.get(
      "tourroutes"
    ) as FormArray;

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    tourRoutesControl.controls.forEach((control) => {
      control.patchValue({
        tour_id: this.id,
      });
    });

    this.rest
      .update("tourroute-data/update/" + this.id, this.addTourRouteForm.value)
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
