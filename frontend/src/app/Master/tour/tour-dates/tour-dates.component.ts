import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import {
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  AbstractControl,
} from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-tour-dates",
  templateUrl: "./tour-dates.component.html",
  styleUrls: ["./tour-dates.component.scss"],
})
export class TourDatesComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addTourdatesForm: FormGroup;
  tourTypeData: any;
  id: any;
  TourData: any;
  cookData: any;
  managerData: any[];
  busDetails: any;
  busTravelData: any;
  acData = [
    {
      name: "Ac",
    },
    {
      name: "Non-Ac",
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
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTourType();
        this.getTourNoValue();
        this.getManager();
        this.getCook();
        this.getBus();
        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("tourmanagement/edit/" + this.id).then(
          (result: any) => {
            this.TourData = result;
          },
          (err) => {
            this.handleError(err);
          }
        );
      },
      (err) => {
        this.handleError(err);
      }
    );
    this.addTourdatesForm = this.formBuilder.group({
      tourdates: this.formBuilder.array([]),
    });
  }

  get dates(): FormArray {
    return this.addTourdatesForm.get("tourdates") as FormArray;
  }

  getBusTypeData(data, index: number) {
    this.rest.edit("bustypeanagement/detail/" + data.id).then(
      (result: any) => {
        this.busDetails = result;
        const tourDatesArray = this.addTourdatesForm.get(
          "tourdates"
        ) as FormArray;

        const selectedTourDateGroup = tourDatesArray.at(index) as FormGroup;
        selectedTourDateGroup
          .get("bus_type")
          .setValue(this.busDetails.bus_type);
        selectedTourDateGroup
          .get("seat_no")
          .setValue(this.busDetails.bus_capacity);
        selectedTourDateGroup
          .get("seat_position")
          .setValue(this.busDetails.seat_position);

        if (this.busDetails.is_upper_deck) {
          selectedTourDateGroup
            .get("upper_deck_bus_type")
            .setValue(this.busDetails.upper_deck_bus_type);
          selectedTourDateGroup
            .get("upper_deck_seat_no")
            .setValue(this.busDetails.upper_deck_bus_capacity);
          selectedTourDateGroup
            .get("upper_deck_seat_position")
            .setValue(this.busDetails.upper_deck_seat_position);
        } else {
          selectedTourDateGroup.get("upper_deck_bus_type").setValue("");
          selectedTourDateGroup.get("upper_deck_seat_no").setValue("");
          selectedTourDateGroup.get("upper_deck_seat_position").setValue("");
        }
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  onBusTypeSelect(data: any, index: number) {
    this.getBusTypeData(data, index);
  }

  getBus() {
    this.rest.getDatatable("bustypeanagement", this.busTravelData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.busTravelData = result;
        } else if (result && Array.isArray(result.data)) {
          this.busTravelData = result.data;
        } else {
          this.busTravelData = [];
        }
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  getCook() {
    this.rest.getDatatable("active-cooks", this.cookData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.cookData = result;
        } else if (result && Array.isArray(result.data)) {
          this.cookData = result.data;
        } else {
          this.cookData = [];
        }
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  getManager() {
    this.rest.getDatatable("active-tourmanager", this.managerData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.managerData = result;
        } else if (result && Array.isArray(result.data)) {
          this.managerData = result.data;
        } else {
          this.managerData = [];
        }
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  addActivityControls(initialValues: any = null): FormGroup {
    return this.formBuilder.group({
      id: [initialValues ? initialValues.id : ""],
      tour_id: [initialValues ? initialValues.tour_id : ""],
      tour_type: [
        initialValues ? initialValues.tour_type : "",
        Validators.required,
      ],
      ac_nonac: [
        initialValues ? initialValues.ac_nonac : "",
        Validators.required,
      ],
      dates: [initialValues ? initialValues.dates : "", Validators.required],
      tour_time: [
        initialValues ? initialValues.tour_time : "",
        Validators.required,
      ],
      tour_manager: [initialValues ? initialValues.tour_manager : ""],
      cook: [initialValues ? initialValues.cook : ""],
      bus_travel: [
        initialValues ? initialValues.bus_travel : "",
        Validators.required,
      ],
      bus_type: [
        initialValues ? initialValues.bus_type : "",
        Validators.required,
      ],
      seat_no: [
        initialValues ? initialValues.seat_no : "",
        Validators.required,
      ],
      seat_position: [
        initialValues ? initialValues.seat_position : "",
        Validators.required,
      ],
      upper_deck_bus_type: [
        initialValues ? initialValues.upper_deck_bus_type : "",
      ],
      upper_deck_seat_no: [
        initialValues ? initialValues.upper_deck_seat_no : "",
      ],
      upper_deck_seat_position: [
        initialValues ? initialValues.upper_deck_seat_position : "",
      ],
      bus_number: [initialValues ? initialValues.bus_number : ""],
      driver_name: [initialValues ? initialValues.driver_name : ""],
      driver_mobile: [
        initialValues ? initialValues.driver_mobile : "",
        Validators.minLength,
      ],
      conductor_name: [initialValues ? initialValues.conductor_name : ""],
      conductor_mobile: [
        initialValues ? initialValues.conductor_mobile : "",
        Validators.minLength,
      ],
    });
  }

  addNewActivity(): void {
    const control = this.addTourdatesForm.get("tourdates") as FormArray;
    control.push(this.addActivityControls());
  }

  removeActivity(i: number): void {
    const control = this.addTourdatesForm.get("tourdates") as FormArray;
    if (control.length > 1) {
      control.removeAt(i);
    }
  }

  getTourNoValue(): void {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("tourdates/" + this.id).then(
      (result: any) => {
        const datesControl = this.addTourdatesForm.get(
          "tourdates"
        ) as FormArray;
        result.forEach((tourdate) => {
          datesControl.push(this.addActivityControls(tourdate));
        });
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  getTourType(): void {
    this.rest.getDatatable("tourtypes", this.tourTypeData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.tourTypeData = result;
        } else if (result && Array.isArray(result.data)) {
          this.tourTypeData = result.data;
        } else {
          this.tourTypeData = [];
        }
      },
      (err) => {
        this.handleError(err);
      }
    );
  }

  addTourdates(): void {
    this.submitted = true;
    if (this.addTourdatesForm.invalid) {
      return;
    }

    const datesControl = this.addTourdatesForm.get("tourdates") as FormArray;

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    datesControl.controls.forEach((control) => {
      control.patchValue({ tour_id: this.id });
    });

    this.rest
      .update("update/date/" + this.id, this.addTourdatesForm.value)
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl("/tour/list");
        },
        (err) => {
          this.handleError(err);
        }
      );
  }

  handleError(err: any): void {
    switch (err["status"]) {
      case 300:
      case 401:
      case 422:
        if (err.error) {
          for (const row in err.error) {
            this.alertService.error(err.error[row].message, "", {
              progressBar: true,
              positionClass: "toast-top-center",
            });
          }
        }
        this.router.navigateByUrl("/tour/list");
        break;
      default:
        this.router.navigateByUrl("/tour/list");
        break;
    }
  }
}
