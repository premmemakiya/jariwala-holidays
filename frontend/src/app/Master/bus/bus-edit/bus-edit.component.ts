import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-bus-edit",
  templateUrl: "./bus-edit.component.html",
  styleUrls: ["./bus-edit.component.scss"],
})
export class BusEditComponent implements OnInit {
  editBusForm: FormGroup;
  submitted = false;
  loggedUser: any;
  id: any;
  cityData: any[];
  stateData: any[];
  state_id: any;
  formData: any;
  isUpperDeck = false;
  busTypeData = [
    {
      name: "Seat",
    },
    {
      name: "Seat + Sofa",
    },
    {
      name: "Sleeper",
    },
  ];

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.editBusForm = this.formBuilder.group({
      travel_name: ["", Validators.required],
      owner_name: ["", Validators.required],
      owner_mobile: ["", Validators.required],
      city_id: ["", Validators.required],
      state_id: [, Validators.required],
      contact_person: ["", Validators.required],
      contact_person_mobile: ["", Validators.required],
      address: [""],
      pincode: [""],
      bus_rate: [""],
      bus_type: [, Validators.required],
      bus_capacity: ["", Validators.required],
      seat_position: ["", Validators.required],
      upper_deck_bus_type: [],
      upper_deck_bus_capacity: [""],
      upper_deck_seat_position: [""],
      is_upper_deck: [false],
      is_active: [],
    });

    this.editBusForm.get("state_id").valueChanges.subscribe((stateId) => {
      this.editBusForm.get("city_id").reset();
    });

    this.editBusForm.get("is_upper_deck").valueChanges.subscribe((checked) => {
      this.toggleUpperDeckFields(checked);
    });

    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getState();

        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("bustypeanagement/edit/" + this.id).then(
          (result: any) => {
            this.editBusForm.patchValue(result);
            this.formData = result;
            this.onloadGetCityData();

            if (this.editBusForm.get("is_upper_deck").value === 1) {
              this.toggleUpperDeckFields(true);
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
                this.router.navigateByUrl("/bus/list");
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
                this.router.navigateByUrl("/bus/list");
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
                this.router.navigateByUrl("/bus/list");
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

  toggleUpperDeckFields(checked: boolean) {
    if (checked) {
      this.editBusForm
        .get("upper_deck_bus_type")
        .setValidators(Validators.required);
      this.editBusForm
        .get("upper_deck_bus_capacity")
        .setValidators(Validators.required);
      this.editBusForm
        .get("upper_deck_seat_position")
        .setValidators(Validators.required);
    } else {
      this.editBusForm.get("upper_deck_bus_type").clearValidators();
      this.editBusForm.get("upper_deck_bus_capacity").clearValidators();
      this.editBusForm.get("upper_deck_seat_position").clearValidators();

      this.editBusForm.patchValue({
        upper_deck_bus_type: "",
        upper_deck_bus_capacity: "",
        upper_deck_seat_position: "",
      });
    }

    this.editBusForm.get("upper_deck_bus_type").updateValueAndValidity();
    this.editBusForm.get("upper_deck_bus_capacity").updateValueAndValidity();
    this.editBusForm.get("upper_deck_seat_position").updateValueAndValidity();
  }

  get f() {
    return this.editBusForm.controls;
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
            this.router.navigateByUrl("/bus/list");
            break;
          case 401:
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
            break;
        }
      }
    );
  }

  onloadGetCityData() {
    const state_id = this.formData.state_id;
    this.state_id = state_id;
    this.getCity();
  }

  getCityData() {
    const state_id = this.editBusForm.get("state_id").value;
    this.state_id = state_id;
    this.getCity();
  }
  getCity() {
    this.rest.get("city/editid/" + this.state_id).then(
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
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center",
                });
              }
            }
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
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
            this.router.navigateByUrl("/bus/list");
            break;
        }
      }
    );
  }

  updateBus() {
    this.submitted = true;
    if (this.editBusForm.invalid) {
      return;
    }

    const is_active = this.editBusForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.editBusForm.patchValue({ is_active });

    this.rest
      .update("bustypeanagement/update/" + this.id, this.editBusForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/bus/list");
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
              this.router.navigateByUrl("/bus/list");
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
              this.router.navigateByUrl("/bus/list");
              break;
          }
        }
      );
  }
}
