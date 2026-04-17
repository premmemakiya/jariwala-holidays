import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { RestService } from "../../../services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-bus-create",
  templateUrl: "./bus-create.component.html",
  styleUrls: ["./bus-create.component.scss"],
})
export class BusCreateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  cityData: any[];
  stateData: any[];
  addBusForm: FormGroup;
  state_id: any;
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
    private formBuilder: FormBuilder,
    private alertService: ToastrService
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

    this.addBusForm = this.formBuilder.group({
      travel_name: ["", Validators.required],
      owner_name: ["", Validators.required],
      owner_mobile: ["", Validators.required],
      city_id: [, Validators.required],
      state_id: [, Validators.required],
      contact_person: ["", Validators.required],
      contact_person_mobile: ["", Validators.required],
      address: [""],
      pincode: [""],
      bus_rate: [""],
      bus_type: [, Validators.required],
      bus_capacity: ["", Validators.required],
      seat_position: ["", Validators.required],
      upper_deck_bus_type: [""],
      upper_deck_bus_capacity: [""],
      upper_deck_seat_position: [""],
      is_upper_deck: [false],
      is_active: [],
    });

    this.addBusForm.get("state_id").valueChanges.subscribe((stateId) => {
      this.addBusForm.get("city_id").reset();
    });

    this.addBusForm.get("is_upper_deck").valueChanges.subscribe((checked) => {
      this.toggleUpperDeckFields(checked);
    });
  }

  toggleUpperDeckFields(checked: boolean) {
    if (checked) {
      // If "Is Upper Deck?" is checked, add required validators
      this.addBusForm
        .get("upper_deck_bus_type")
        .setValidators(Validators.required);
      this.addBusForm
        .get("upper_deck_bus_capacity")
        .setValidators(Validators.required);
      this.addBusForm
        .get("upper_deck_seat_position")
        .setValidators(Validators.required);
    } else {
      // If not checked, remove validators
      this.addBusForm.get("upper_deck_bus_type").clearValidators();
      this.addBusForm.get("upper_deck_bus_capacity").clearValidators();
      this.addBusForm.get("upper_deck_seat_position").clearValidators();
    }

    // Update the validity state
    this.addBusForm.get("upper_deck_bus_type").updateValueAndValidity();
    this.addBusForm.get("upper_deck_bus_capacity").updateValueAndValidity();
    this.addBusForm.get("upper_deck_seat_position").updateValueAndValidity();
  }

  get f() {
    return this.addBusForm.controls;
  }

  getCityData() {
    const state_id = this.addBusForm.get("state_id").value;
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

  addBus() {
    this.submitted = true;
    if (this.addBusForm.invalid) {
      return;
    }

    const is_active = this.addBusForm.get("is_active").value ? 1 : 0;

    // Set the is_active field in the form data
    this.addBusForm.patchValue({ is_active });

    this.rest.create("bustypeanagement/create", this.addBusForm.value).then(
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
