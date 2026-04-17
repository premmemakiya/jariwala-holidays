import { Component, HostListener, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import swal from "sweetalert2";
import {
  NgbModal,
  ModalDismissReasons,
  NgbActiveModal
} from "@ng-bootstrap/ng-bootstrap";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { TranslateService } from "@ngx-translate/core";
import { id } from "@swimlane/ngx-charts";
import { retry } from "rxjs/operators";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { Location } from "@angular/common";
import { OnDestroy } from "@angular/core";
@Component({
  selector: "app-seat-chart",
  templateUrl: "./seat-chart.component.html",
  styleUrls: ["./seat-chart.component.scss"]
})
export class SeatChartComponent implements OnInit, OnDestroy {
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  searchItem: any;
  submitted = false;
  selectedSeatLabel: string;
  tourDetail: any;
  id: any;
  addBookingForm: FormGroup;
  tour_number: any;
  totalSeats: any;
  totalColumn: any;
  seatChart: Array<Array<string | number>> = [];
  upperdeckseatChart: Array<Array<string | number>> = [];
  SleeperBusSeatChart: Array<Array<string | number>> = [];
  SleeperUpperDeckBusSeatChart: Array<Array<string | number>> = [];
  character: any;
  resultOfColumn: any;
  bus_type: any;
  bookingData: any;
  seatNumbers: any;
  bookSeatData: any;
  passenger_name: any;
  gender: any;
  address: any;
  tour_manager: any;
  tour_managerResult: any;
  cook: any;
  cookResult: any;
  tour_instruction: any;
  tour_instructionResult: any;
  user_id: any;
  resuser: any;
  resuserdata: any;
  placeholders: any = {};
  seatBookingInfo: {
    [seatLabel: string]: {
      passenger_name: string;
      gender: string;
      age: string;
      address: string;
      tour_date: string;
      user: string;
      receipt_no: string;
      user_id: string;
    };
  } = {};
  seatDataMap: { [seatLabel: string]: any } = {};
  CombinedSleeperSeats: any[] = [];
  headers: string[] = [];

  requestedSeatNumbers: Map<string | number, boolean> = new Map();
  resultbookingData: any;
  PricingTypeData: any;
  upper_deck_bus_type: any;
  upper_deck_totalSeats: any;
  upper_deck_totalColumn: any;
  tourdatesDetails: any;
  GenderData = [
    {
      name: "Male"
    },
    {
      name: "Female"
    }
  ];
  PaymentModeData = [
    {
      name: "Cash"
    },
    {
      name: "Online(Bank Transfer)"
    },
    {
      name: "Online(UPI)"
    }
  ];
  clientsData: any;
  isEditMode: boolean = false;

  holdSeats: any[] = [];
  releasedSeats: string[] = [];
  contextMenuVisible = false;
  contextMenuPosition = { x: "0px", y: "0px" };
  contextSeat: string | null = null;
  age: any;
  ratePriceMap = new Map<
    number,
    {
      price: number;
      from_date: string;
      to_date: string;
      ac_nonac: string;
      type: string;
    }
  >();
  tour_date: any;
  lockedSeats: any[] = [];
  selectedSeats: string[] = [];
  intervalId: any;

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService,
    private formBuilder: FormBuilder,
    private location: Location
  ) {
    this.searchItem = "";
  }

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.user_id = this.loggedUser.id;
        this.getTourData();
        this.getSeatBookData();
        this.getAllClients();
        const currentDate = new Date().toISOString().split("T")[0];
        this.addBookingForm.get("booking_date_data").setValue(currentDate);

        this.getAllHoldSheets();
        this.getPricingType();
        // this.calculateTotalAmount();
        this.addBookingForm.valueChanges.subscribe(() => {
          this.calculateTotalAmount();
        });

        // if (!this.isAgent()) {
        //   this.addBookingForm
        //     .get("booking_person_name")
        //     .setValidators([Validators.required]);
        //   this.addBookingForm
        //     .get("booking_person_mno")
        //     .setValidators([Validators.required]);
        // } else {
        //   this.addBookingForm.get("booking_person_name").clearValidators();
        //   this.addBookingForm.get("booking_person_mno").clearValidators();
        // }

        this.intervalId = setInterval(() => {
          this.getLockedSeats();
        }, 1000);
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.addBookingForm = this.formBuilder.group({
      id: [""],
      tour_number: [""],
      tour_date_id: [this.id, Validators.required],
      tour_id: [],
      booking_date_data: ["", Validators.required],
      tour_date_data: ["", Validators.required],
      booking_person_name: [],
      booking_person_mno: [""],
      booking_person_mno_2: [""],
      booking_person_email: [""],
      booking_person_address: [""],
      boarding_place: [""],
      boarding_date: [""],
      boarding_time: [""],
      total_room: [""],
      total_extra_bed: [""],
      total_amount: [""],
      gst: [""],
      gst_rate: [""],
      discount: [""],
      commission: [""],
      extra: [""],
      grand_total: [""],
      payment_mode: [],
      advance_amount: [""],
      balance_amount: [""],
      seat_no: ["", Validators.required],
      user_id: ["", Validators.required],
      remark: [""],
      agent_name: [""],
      PassengerDetail: this.formBuilder.array([]),
      booking_pricing_details: this.formBuilder.array([]),
      booking_extra_child: this.formBuilder.array([])
    });
  }

  // Getter for easier access
  get bookingExtraChildArray(): FormArray {
    return this.addBookingForm.get("booking_extra_child") as FormArray;
  }
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  goBack() {
    this.location.back();
  }

  isSeatLocked(seat: string): boolean {
    return this.lockedSeats.some((s) => s.seat_no === String(seat));
  }

  isSeatLockedByMe(seat: string): boolean {
    return this.lockedSeats.some(
      (s) => s.seat_no === String(seat) && s.user_id === this.loggedUser.id
    );
  }

  getLockedSeats() {
    this.rest.get("seat-lock/" + this.id).then(
      (res: any) => {
        this.lockedSeats = res.data || [];
      },
      (err) => {
        console.error("Error fetching locked seats", err);
      }
    );
  }

  // Create a new child row
  createChild(): FormGroup {
    return this.formBuilder.group({
      child_name: [""],
      gender: [""],
      age: [""]
    });
  }

  // Add child row
  addChild() {
    this.bookingExtraChildArray.push(this.createChild());
  }

  // Remove child row
  removeChild(index: number) {
    this.bookingExtraChildArray.removeAt(index);
  }

  showTable: boolean = true;

  get f() {
    return this.addBookingForm.controls;
  }

  @HostListener("document:click")
  onDocumentClick() {
    this.contextMenuVisible = false;
  }

  onRightClick(event: MouseEvent, seat: string) {
    event.preventDefault(); // stop default browser menu
    this.contextSeat = seat;

    this.contextMenuPosition.x = event.clientX + "px";
    this.contextMenuPosition.y = event.clientY + "px";
    this.contextMenuVisible = true;
  }

  isAgent(): boolean {
    return this.loggedUser?.roles?.some((r: any) => r.name === "Agent");
  }

  isSuperAdmin(): boolean {
    return this.loggedUser?.roles?.some((r: any) => r.name === "Super Admin");
  }

  isBranch(): boolean {
    return this.loggedUser?.roles?.some((r: any) => r.name === "Branch");
  }

  holdSeat(seat: string) {
    if (this.isAvailabilityViewer()) {
      this.alertService.error(
        "You have view-only access. No actions allowed.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }
    if (this.isTourExpired()) {
      this.alertService.error(
        "Tour is departed. You cannot select seats.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    swal
      .fire({
        title: `Hold seat ${seat}?`,
        icon: "question",
        html: `
      <div style="text-align:left">
        <label style="font-weight:600;">Remark</label>
        <input id="remark" class="swal2-input" placeholder="Enter remark (optional)" style="margin:5px 0 15px 0;">

        <div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
  
          <label style="font-weight:600; min-width:130px;">
            Hold Duration <span style="color:red">*</span>
          </label>

          <select id="hours" 
            style="
              flex:1;
              height:40px;
              border:1px solid #d9d9d9;
              border-radius:6px;
              padding:0 10px;
              font-size:14px;
              outline:none;
            ">
            <option value="">Select duration</option>
            <option value="3">3 Hours</option>
            <option value="6">6 Hours</option>
            <option value="12">12 Hours</option>
            <option value="24">24 Hours</option>
          </select>

        </div>
      </div>
    `,
        showCancelButton: true,
        confirmButtonText: "Yes, Hold it!",
        cancelButtonText: "Cancel",
        focusConfirm: false,
        preConfirm: () => {
          const remark = (document.getElementById("remark") as HTMLInputElement)
            ?.value;
          const hours = (document.getElementById("hours") as HTMLSelectElement)
            ?.value;

          if (!hours) {
            swal.showValidationMessage("Please select hold duration");
            return false;
          }

          return { remark, hours };
        }
      })
      .then((result) => {
        if (result.isConfirmed && result.value) {
          const remark = result.value.remark;
          const hours = result.value.hours;

          const payload: any = {
            seat_no: seat,
            tour_date_id: this.tourdatesDetails.id,
            user_id: this.loggedUser.id,
            remark: remark || null,
            hours: Number(hours)
          };

          console.log("Payload:", payload);

          this.holdSeats.push(payload);

          this.rest.create("hold-sheet", payload).then(
            (res: any) => {
              this.alertService.success(res.message, "", {
                progressBar: true,
                positionClass: "toast-top-center"
              });
              this.getAllHoldSheets();
            },
            (err) => this.handleErrors(err)
          );

          this.contextMenuVisible = false;
        }
      });
  }

  releaseSeat(seat: string) {
    if (this.isAvailabilityViewer()) {
      this.alertService.error(
        "You have view-only access. No actions allowed.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    if (this.isTourExpired()) {
      this.alertService.error(
        "Tour is departed. You cannot select seats.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }
    swal
      .fire({
        title: "Release this seat?",
        text: `Are you sure you want to release seat ${seat}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, Release it!",
        cancelButtonText: "Cancel"
      })
      .then((result) => {
        if (result.isConfirmed) {
          if (!this.releasedSeats.includes(seat)) {
            this.releasedSeats.push(seat);
            this.holdSeats = this.holdSeats.filter((s) => s.seat_no !== seat);
          }
          const payload = {
            seat_no: seat,
            tour_date_id: this.tourdatesDetails.id,
            user_id: this.loggedUser.id
          };

          console.log("Release Payload:", payload);

          this.rest.create("release-sheet", payload).then(
            (result: any) => {
              this.alertService.success(result.message, "", {
                progressBar: true,
                positionClass: "toast-top-center"
              });
              this.getAllHoldSheets();
            },
            (err) => this.handleErrors(err)
          );

          this.contextMenuVisible = false;
        }
      });
  }

  isSeatHold(seat: string | number): boolean {
    return this.holdSeats.some((s) => s.seat_no === String(seat));
  }

  getHoldRemark(seat: string): string | null {
    const hold = this.holdSeats?.find(
      (h: any) =>
        h.seat_no === String(seat) &&
        h.tour_date_id === this.tourdatesDetails.id
    );
    return hold ? hold.remark : null;
  }

  getHoldUserName(seat: string): string | null {
    const hold = this.holdSeats?.find(
      (h: any) =>
        h.seat_no === String(seat) &&
        h.tour_date_id === this.tourdatesDetails.id
    );
    return hold ? hold.user.first_name + hold.user.last_name : null;
  }

  getAllHoldSheets() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.get("hold-sheet/" + this.id).then(
      (result: any) => {
        if (result.data) {
          this.holdSeats = result.data;
          console.log(this.holdSeats);
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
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
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  getAllClients() {
    this.rest.getDatatable("clients", this.clientsData).then(
      (result: any) => {
        if (result.data && result.data.length > 0) {
          this.clientsData = result.data;
        }
      },
      (err) => {
        switch (err["status"]) {
          case 300:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 401:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
          case 422:
            if (err.error) {
              for (var row in err.error) {
                this.alertService.error(err.error[row].message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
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
                  positionClass: "toast-top-center"
                });
              }
            }
            this.router.navigateByUrl("/");
            break;
        }
      }
    );
  }

  onClientSelect(client) {
    if (client) {
      this.addBookingForm.patchValue({
        booking_person_name: client.name,
        booking_person_mno: client.mobile_no,
        booking_person_email: client.email,
        booking_person_address: client.address
      });
    } else {
      // Reset fields if no client selected (for new entry)
      this.addBookingForm.patchValue({
        booking_person_name: "",
        booking_person_mno: "",
        booking_person_email: "",
        booking_person_address: ""
      });
    }
  }

  calculateTotalAmount() {
    const bookingPricingDetails = this.addBookingForm.get(
      "booking_pricing_details"
    ) as FormArray;

    let totalAmount = bookingPricingDetails.controls.reduce((total, group) => {
      const totalValue = group.get("total").value || 0;
      return total + totalValue;
    }, 0);

    const commission = +this.addBookingForm.get("commission").value || 0;
    const extra = +this.addBookingForm.get("extra").value || 0;
    const gstRate = +this.addBookingForm.get("gst_rate").value || 0;
    const discount = +this.addBookingForm.get("discount").value || 0;
    const advance_amount =
      +this.addBookingForm.get("advance_amount").value || 0;

    const gst = (totalAmount * gstRate) / 100;

    const grandTotal = totalAmount + gst - discount + commission + extra;
    const balance_amount_value = grandTotal - advance_amount;

    this.addBookingForm.patchValue(
      {
        total_amount: totalAmount.toFixed(2),
        gst: gst.toFixed(2),
        grand_total: grandTotal.toFixed(2),
        balance_amount: balance_amount_value.toFixed(2)
      },
      { emitEvent: false }
    );
  }

  getValue(TourID) {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("tourrate/" + TourID).then(
      (result: any) => {
        const matchedRates = result.filter((rate) => {
          return (
            // rate.from_date >= this.tourdatesDetails.dates &&
            // rate.to_date >= this.tourdatesDetails.dates &&
            rate.type === this.tourdatesDetails.tour_type &&
            rate.ac_nonac === this.tourdatesDetails.ac_nonac
          );
        });

        this.ratePriceMap.clear();

        if (matchedRates.length) {
          matchedRates.forEach((rate) => {
            this.ratePriceMap.set(rate.pricing_type_id, {
              price: +rate.price,
              from_date: rate.fromdate,
              to_date: rate.todate,
              type: rate.type,
              ac_nonac: rate.ac_nonac
            });
          });
        }

        console.log(matchedRates);
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  isDateInRange(pricingId: number): number | null {
    const bookingDate = new Date(this.tourdatesDetails.dates); // booking date
    const pricingData = this.ratePriceMap.get(pricingId);

    if (!pricingData) return null;

    const from = new Date(pricingData.from_date);
    const to = new Date(pricingData.to_date);

    if (
      bookingDate >= from &&
      bookingDate <= to &&
      this.tourdatesDetails.ac_nonac === pricingData.ac_nonac &&
      this.tourdatesDetails.tour_type === pricingData.type
    ) {
      return pricingData.price;
    }
    return null;
  }

  getPricingType() {
    this.rest.getDatatable("pricingtype-data", "").then(
      (result: any) => {
        this.PricingTypeData = [];

        let dataToUse: any[] = [];

        if (Array.isArray(result)) {
          dataToUse = result;
        } else if (result && Array.isArray(result.data)) {
          dataToUse = result.data;
        }

        this.PricingTypeData = dataToUse; // Store the data for dropdowns
        const pricingArray = this.addBookingForm.get(
          "booking_pricing_details"
        ) as FormArray;

        // Clear existing controls before adding new ones
        while (pricingArray.length !== 0) {
          pricingArray.removeAt(0);
        }

        // Add a form group for each pricing type received
        dataToUse.forEach((item) => {
          pricingArray.push(this.createPricingItem(item));
        });
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  createPricingItem(pricingItem: any): FormGroup {
    const group = this.formBuilder.group({
      pricing_type_id: [pricingItem.pricing_type_id],
      name: [pricingItem.name],
      quantity: [""],
      price: [""],
      total: [0]
    });

    // Subscribe to value changes to update the total
    group.valueChanges.subscribe((val) => {
      const quantity = val.quantity || 0;
      const price = val.price || 0;
      const total = quantity * price;
      group.get("total").setValue(total, { emitEvent: false }); // Avoid infinite loop
    });

    return group;
  }

  handleErrors(err) {
    // 👉 If single error message
    if (err.error && err.error.message) {
      this.alertService.error(err.error.message, "", {
        progressBar: true,
        positionClass: "toast-top-center"
      });
    }

    // 👉 If multiple errors (validation case)
    else if (Array.isArray(err.error)) {
      err.error.forEach((error) => {
        this.alertService.error(error.message, "", {
          progressBar: true,
          positionClass: "toast-top-center"
        });
      });
    }

    // 👉 Fallback
    else {
      this.alertService.error("Something went wrong!", "", {
        progressBar: true,
        positionClass: "toast-top-center"
      });
    }

    // 👉 Status handling
    switch (err.status) {
      case 300:
      case 401:
        this.router.navigateByUrl("/tour/list");
        break;
      case 422:
        this.router.navigateByUrl("/login");
        break;
      case 500:
        // ❗ IMPORTANT → stay on same page (no redirect)
        break;
      default:
        this.router.navigateByUrl("/tour/list");
        break;
    }
  }

  addActivityControls() {
    return this.formBuilder.group({
      seat_no: [this.selectedSeatLabel],
      tour_date_id: [this.id],
      Passenger_name: [""],
      gender: [""],
      age: [""],
      user_id: [this.user_id]
    });
  }

  addNewActivity() {
    const control = this.addBookingForm.get("PassengerDetail") as FormArray;
    control.push(this.addActivityControls());
  }

  deleteData(seatNo) {
    if (this.isAvailabilityViewer()) {
      this.alertService.error(
        "You have view-only access. No actions allowed.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    if (this.isTourExpired()) {
      this.alertService.error(
        "Tour is departed. You cannot select seats.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    swal
      .fire({
        title: this.translate.instant("Are you sure?"),
        text: this.translate.instant("You won't be able to revert this!"),
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#2f8be6",
        cancelButtonColor: "#f7f7f8",
        confirmButtonText: this.translate.instant("Yes, delete it!"),
        cancelButtonText: this.translate.instant("No, cancel"),
        buttonsStyling: false,
        reverseButtons: true,
        customClass: {
          confirmButton:
            "btn btn-info btn-raised btn-custom-size-128 margin-left-10",
          cancelButton: "btn btn-outline-secondary btn-custom-size-128"
        }
      })
      .then((result) => {
        if (result.isConfirmed) {
          const control = this.addBookingForm.get(
            "PassengerDetail"
          ) as FormArray;
          control.clear();
          this.route.params.subscribe((params) => {
            this.id = +params["id"];
          });

          this.rest
            .delete("booking_master/deletebooking/" + seatNo + "/" + this.id)
            .then(
              (result: any) => {
                this.addBookingForm.get("user_id").setValue(this.loggedUser.id);

                delete this.seatBookingInfo[seatNo];

                this.alertService.success(result.message, "", {
                  progressBar: true,
                  positionClass: "toast-top-center"
                });
              },
              (err) => {
                this.handleErrorResponse(err);
              }
            );
        }
      });
  }

  getdata(seatNo) {
    if (this.isAvailabilityViewer()) {
      this.alertService.error(
        "You have view-only access. No actions allowed.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    if (this.isTourExpired()) {
      this.alertService.error(
        "Tour is departed. You cannot select seats.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    seatNo = seatNo.toString();
    if (
      this.requestedSeatNumbers.has(seatNo) &&
      this.requestedSeatNumbers.get(seatNo)
    ) {
      return;
    }
    this.selectedSeats.push(seatNo);

    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("booking_masterSeatNoData/" + seatNo + "/" + this.id).then(
      (result: any) => {
        this.isEditMode = true;

        const passengerData = result.data[0];
        const bookingData = passengerData.seat_chart;
        const control = this.addBookingForm.get("PassengerDetail") as FormArray;
        const seatNumbersString = bookingData.seat_no;
        let seatNumbersArray = seatNumbersString.split(",");
        seatNumbersArray.forEach((seatNo: string) => {
          const seatNumber = seatNo;
          this.processSeatNumber(seatNumber, control);
        });

        this.addBookingForm.patchValue({
          id: bookingData.id,
          tour_number: bookingData.tour_number,
          tour_date_id: bookingData.tour_date_id,
          booking_date_data: bookingData.booking_date_data,
          tour_date_data: bookingData.tour_date_data,
          booking_person_address: bookingData.booking_person_address,
          booking_person_name: bookingData.booking_person_name,
          booking_person_mno: bookingData.booking_person_mno,
          booking_person_mno_2: bookingData.booking_person_mno_2,
          booking_person_email: bookingData.booking_person_email,
          boarding_place: bookingData.boarding_place,
          boarding_date: bookingData.boarding_date,
          boarding_time: bookingData.boarding_time,
          total_room: bookingData.total_room,
          total_extra_bed: bookingData.total_extra_bed,
          seat_no: bookingData.seat_no,
          user_id: bookingData.user_id,
          remark: bookingData.remark,
          agent_name: bookingData.agent_name,

          total_amount: bookingData.total_amount,
          gst: bookingData.gst,
          gst_rate: bookingData.gst_rate,
          discount: bookingData.discount,
          commission: bookingData.commission,
          extra: bookingData.extra,
          grand_total: bookingData.grand_total,
          advance_amount: bookingData.advance_amount,
          balance_amount: bookingData.balance_amount
        });

        const pricingArray = this.addBookingForm.get(
          "booking_pricing_details"
        ) as FormArray;

        if (bookingData.booking_pricing && bookingData.booking_pricing.length) {
          bookingData.booking_pricing.forEach((bp) => {
            // find the matching pricing type form group
            const matchIndex = pricingArray.controls.findIndex(
              (ctrl) => ctrl.get("pricing_type_id").value == bp.pricing_type_id
            );

            if (matchIndex > -1) {
              pricingArray.at(matchIndex).patchValue({
                quantity: bp.quantity,
                price: bp.price,
                total: bp.total
              });
            }
          });
        }

        const extraChildArray = this.addBookingForm.get(
          "booking_extra_child"
        ) as FormArray;

        // Clear existing children first
        while (extraChildArray.length) {
          extraChildArray.removeAt(0);
        }

        // Populate from API data
        if (
          bookingData.booking_extra_child &&
          bookingData.booking_extra_child.length
        ) {
          bookingData.booking_extra_child.forEach((child) => {
            extraChildArray.push(
              this.formBuilder.group({
                child_name: [child.child_name || ""],
                gender: [child.gender || ""],
                age: [child.age || ""],
                id: [child.id || null], // optional: to track existing records for update
                seat_chart_id: [child.seat_chart_id || null] // optional: link to parent
              })
            );
          });
        }
        // else {
        //   // If no children, add one empty row
        //   extraChildArray.push(this.createChild());
        // }
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );
  }

  processSeatNumber(seatNumber: number | string, control: FormArray) {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("booking_master/editno/" + seatNumber + "/" + this.id).then(
      (result) => {
        this.resultbookingData = result;

        const passengerFormGroup: FormGroup = this.formBuilder.group({
          id: [this.resultbookingData.id],
          seat_no: [seatNumber],
          tour_date_id: [this.resultbookingData.tour_date_id],
          Passenger_name: [this.resultbookingData.Passenger_name],
          gender: [this.resultbookingData.gender],
          age: [this.resultbookingData.age],
          user_id: [this.resultbookingData.user_id]
        });
        control.push(passengerFormGroup);

        this.requestedSeatNumbers.set(seatNumber, true);
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );
  }

  getBookSeatData(seatNo) {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("booking_masterSeatNoData/" + seatNo + "/" + this.id).then(
      (result: any) => {
        if (result.data.length > 0) {
          const bookSeatData = result.data[0];
          this.seatDataMap[seatNo] = bookSeatData;
          const { Passenger_name, gender, age, seat_chart, user_id } =
            bookSeatData;

          const passenger_name = Passenger_name;
          const receipt_no = seat_chart?.receipt_no;
          this.passenger_name = passenger_name;
          const address = seat_chart?.booking_person_address;
          this.address = address;
          const tour_date = seat_chart?.tour_date_data;
          ((this.tour_date = tour_date), (this.gender = gender));
          this.age = age;
          this.rest.edit("user/detail/" + user_id).then(
            (result) => {
              this.resuserdata = result;
              this.resuser = this.resuserdata.username;
              if (this.resuser) {
                this.seatBookingInfo[seatNo] = {
                  passenger_name: passenger_name,
                  gender: gender,
                  age: age,
                  address: address || "Address not available",
                  tour_date: tour_date,
                  user: this.resuser,
                  receipt_no: receipt_no,
                  user_id: user_id
                };
              }
            },
            (err) => {
              this.handleErrorResponse(err);
            }
          );
        }
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );
  }

  canShowSeat(seat: string): boolean {
    const hasData =
      this.seatBookingInfo[seat] ||
      this.getHoldRemark(seat) ||
      this.getHoldUserName(seat);

    // ❌ data nathi to kai pan na dekhadavu
    if (!hasData) return false;

    // ✅ superadmin hoy to direct allow
    if (this.itsSuperadminRole()) return true;

    // ✅ normal user condition
    return (
      (!this.isAgent() ||
        this.seatBookingInfo[seat]?.user_id === this.loggedUser.id) &&
      this.seatBookingInfo[seat]?.user_id === this.loggedUser.id
    );
  }

  itsSuperadminRole(): boolean {
    const allowedRoles = ["Super Admin"];
    return this.loggedUser.roles.some((role) =>
      allowedRoles.includes(role.name)
    );
  }

  checkDateMismatch(seat: string): boolean {
    const seatData = this.seatBookingInfo[seat];
    if (seatData) {
      const tourDateData = this.tourdatesDetails.dates;
      // Fetch the original tour_date_data from the API response or default it to null
      const originalTourDate = this.getOriginalTourDate(seat);
      return originalTourDate !== tourDateData;
    }
    return false;
  }

  getOriginalTourDate(seat: string): string | null {
    // Assume this.seatDataMap stores the original data retrieved from the backend
    return this.seatDataMap?.[seat]?.seat_chart?.tour_date_data || null;
  }

  getSeatBookData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.edit("booking_masterData/" + this.id).then(
      (result: any) => {
        this.bookingData = result.data;
        this.seatNumbers = this.bookingData.map((item) => item.seat_no);
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );
  }

  getTourData() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });
    this.rest.edit("tourdates/detail/" + this.id).then(
      (result: any) => {
        this.tourdatesDetails = result;
        this.getValue(this.tourdatesDetails.tour_id);

        if (this.tourdatesDetails.bus_type === "Sleeper") {
          this.generateCombinedSleeperSeats();
        }
        this.addBookingForm
          .get("tour_id")
          .setValue(this.tourdatesDetails.tour_id);
        this.tour_manager = this.tourdatesDetails.tour_manager;
        if (this.tour_manager == 0) {
          this.tour_manager = "";
        } else {
          this.rest
            .get("tourmanager/edit/" + this.tour_manager)
            .then((result) => {
              this.tour_managerResult = result;
              this.tour_manager = this.tour_managerResult.name;
            });
        }
        this.cook = this.tourdatesDetails.cook;
        if (this.cook == 0) {
          this.cook = "";
        } else {
          this.rest.get("cook/edit/" + this.cook).then((result) => {
            this.cookResult = result;
            this.cook = this.cookResult.name;
          });
        }
        this.rest.edit("tourmanagement/detail/" + result.tour_id).then(
          (result) => {
            this.tourDetail = result;

            this.tour_instruction = this.tourDetail.tour_instruction;
            if (this.tour_instruction == 0) {
              this.tour_instruction = "";
            } else {
              this.rest
                .get("instruction/edit/" + this.tour_instruction)
                .then((result) => {
                  this.tour_instructionResult = result;
                  this.tour_instruction =
                    this.tour_instructionResult.instruction_detail;
                });
            }
            this.tour_number = this.tourDetail.tour_number;
            this.totalSeats = this.tourdatesDetails.seat_no;
            this.totalColumn = this.tourdatesDetails.seat_position;
            this.upper_deck_totalSeats =
              this.tourdatesDetails.upper_deck_seat_no;
            this.upper_deck_totalColumn =
              this.tourdatesDetails.upper_deck_seat_position;

            this.bus_type = this.tourdatesDetails.bus_type;
            this.upper_deck_bus_type =
              this.tourdatesDetails.upper_deck_bus_type;
            if (this.bus_type === "Seat") {
              this.generateSeatChart();
            } else if (this.bus_type === "Seat + Sofa") {
              this.generateSeatSofaChart();
            } else if (this.bus_type === "Sleeper") {
              this.generateSleeperSeatChart();
            }
            if (this.upper_deck_bus_type === "Seat") {
              this.generateUpperdeckSeatChart();
            } else if (this.upper_deck_bus_type === "Seat + Sofa") {
              this.generateUpperDeckSeatSofaChart();
            } else if (this.upper_deck_bus_type === "Sleeper") {
              this.generateUpperDeckSleeperSeatChart();
            }
            //this.generateSeatChart();
          },
          (err) => {
            this.handleErrorResponse(err);
          }
        );
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );
  }

  // Inside your component class
  onMergedSeatSelected(seat: string, isSelected: boolean) {
    this.onSeatSelected(seat, isSelected);
  }

  isMergedSeatBookedOrHeld(seat: string): boolean {
    return !!this.seatBookingInfo[seat] || this.isSeatHold(seat);
  }

  checkMergedDateMismatch(seat: string): boolean {
    return this.checkDateMismatch(seat) || this.checkDateMismatch(seat);
  }

  isMergedSeatHeld(seat: string): boolean {
    return this.isSeatHold(seat) || this.isSeatHold(seat);
  }

  getMergedSeatBookingInfo(seat: string) {
    return this.seatBookingInfo[seat];
  }

  generateCombinedSleeperSeats() {
    this.CombinedSleeperSeats = [];
    this.headers = [];

    const totalSeats = parseInt(this.tourdatesDetails.seat_no, 10);
    const pos = this.tourdatesDetails.seat_position || "2+2";
    const cols = pos.split("+").map((x) => +x);

    this.headers = []
      .concat(Array(cols[0]).fill("Down"))
      .concat(Array(cols[0]).fill("Up"))
      .concat([" "])
      .concat(Array(cols[1]).fill("Up"))
      .concat(Array(cols[1]).fill("Down"));

    let seatNum = 1;
    let alphabetSeatCode = 65; // ASCII for 'A'
    let totalSeatCount = 0;

    // Determine the type of chart based on total seats and position
    const is2x1Chart = pos === "1+2";
    const is2x2Chart48Seats = pos === "2+2" && totalSeats === 48;

    while (totalSeatCount < totalSeats) {
      const row: string[] = [];

      if (
        (totalSeats === 42 || totalSeats === 50) &&
        totalSeatCount === totalSeats - 2
      ) {
        this.addLastRowTwoSeats(seatNum, alphabetSeatCode);
        break;
      }

      // --- Left Down Block ---
      if (is2x1Chart || (is2x2Chart48Seats && totalSeatCount < 8)) {
        if (cols[0] === 2) {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          alphabetSeatCode++;
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);

          alphabetSeatCode++;
        } else {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);

          alphabetSeatCode++;
        }
      } else {
        if (cols[0] === 2) {
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
        } else {
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
        }
      }
      totalSeatCount += cols[0] === 2 ? 2 : 1;

      // --- Left Up Block ---
      if (is2x1Chart || (is2x2Chart48Seats && totalSeatCount < 8)) {
        if (cols[0] === 2) {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
        } else {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
        }
      } else {
        if (cols[0] === 2) {
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
        } else {
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
        }
      }
      totalSeatCount += cols[0] === 2 ? 2 : 1;

      // --- Spacer (aisle) ---
      row.push("--");

      // --- Right Up Block ---
      if (is2x2Chart48Seats && totalSeatCount < 8) {
        if (cols[1] === 2) {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
        } else {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);

          alphabetSeatCode++;
        }
      } else {
        if (cols[1] === 2) {
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
        } else {
          row.push(`${seatNum}-UP`);
          this.getBookSeatData(`${seatNum}-UP`);
          seatNum++;
        }
      }
      totalSeatCount += cols[1] === 2 ? 2 : 1;

      // --- Right Down Block ---
      if (is2x2Chart48Seats && totalSeatCount < 8) {
        if (cols[1] === 2) {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          alphabetSeatCode++;
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          alphabetSeatCode++;
        } else {
          row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);
          alphabetSeatCode++;
        }
      } else {
        if (cols[1] === 2) {
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
        } else {
          row.push(`${seatNum}-DW`);
          this.getBookSeatData(`${seatNum}-DW`);
          seatNum++;
        }
      }
      totalSeatCount += cols[1] === 2 ? 2 : 1;

      this.CombinedSleeperSeats.push(row);
    }
  }

  addLastRowTwoSeats(seatNum: number, alphabetSeatCode: number) {
    const row: string[] = [];

    if (alphabetSeatCode <= 90) {
      row.push(`${String.fromCharCode(alphabetSeatCode)}-DW`);
      this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-DW`);
      alphabetSeatCode++;

      row.push(`${String.fromCharCode(alphabetSeatCode)}-UP`);
      this.getBookSeatData(`${String.fromCharCode(alphabetSeatCode)}-UP`);
      alphabetSeatCode++;
    } else {
      row.push(`${seatNum}-DW`);
      this.getBookSeatData(`${seatNum}-DW`);
      seatNum++;

      row.push(`${seatNum}-UP`);
      this.getBookSeatData(`${seatNum}-UP`);
      seatNum++;
    }

    this.CombinedSleeperSeats.push(row);
  }

  getGridClass() {
    if (this.tourdatesDetails.seat_position === "1+2") {
      return "sleeper-grid-1-2";
    } else {
      return "sleeper-grid";
    }
  }

  // Add this method to your component class
  getBookingInfoForSeat(seat: string) {
    const numericSeat = seat.replace("-UP", "");
    return this.seatBookingInfo[numericSeat];
  }
  removeActivityControls(seatLabel: string) {
    const control = this.addBookingForm.get("PassengerDetail") as FormArray;
    const index = control.controls.findIndex(
      (x) => x.get("seat_no").value === seatLabel
    );
    if (index !== -1) {
      control.removeAt(index);
      this.addBookingForm.get("PassengerDetail") as FormArray;
    }
  }

  isTourExpired(): boolean {
    if (!this.tourdatesDetails?.dates || !this.tourDetail?.tour_days) {
      return false;
    }

    const startDate = new Date(this.tourdatesDetails.dates);
    const totalDays = Number(this.tourDetail.tour_days);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + totalDays);

    const today = new Date();

    return today > endDate;
  }

  isAvailabilityViewer(): boolean {
    return this.loggedUser?.roles?.some(
      (r: any) => r.name === "Availability Viewer"
    );
  }

  onSeatSelected(seat: string, isSelected: boolean) {
    if (this.isAvailabilityViewer()) {
      this.alertService.error(
        "You have view-only access. No actions allowed.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    if (this.isTourExpired()) {
      this.alertService.error(
        "Tour is departed. You cannot select seats.",
        "",
        { positionClass: "toast-top-center" }
      );
      return;
    }

    if (isSelected) {
      const payload = {
        seat_no: seat,
        tour_date_id: this.tourdatesDetails.id,
        user_id: this.loggedUser.id
      };

      this.rest.create("seat-lock", payload).then(
        (res: any) => {
          if (res.status === "locked" || res.status === "updated") {
            this.selectedSeatLabel = seat;
            this.selectedSeats.push(seat);

            this.addNewActivity();
            this.countSeatNumbers();
            this.getLockedSeats();
          } else {
            this.alertService.error(res.message);
          }
        },
        () => {
          this.alertService.error("Seat already locked!");
        }
      );
    } else {
      this.rest
        .create("seat-unlock", {
          seat_no: seat,
          tour_date_id: this.tourdatesDetails.id,
          user_id: this.loggedUser.id
        })
        .then(() => {
          this.removeActivityControls(seat);
          this.countSeatNumbers();
          this.getLockedSeats();
          this.selectedSeats = this.selectedSeats.filter((s) => s !== seat);
        });
    }
  }

  countSeatNumbers() {
    const control = this.addBookingForm.get("PassengerDetail") as FormArray;
    const seatNumbers = control.controls
      .map((x) => x.get("seat_no").value)
      .filter((x) => x !== null);
    this.addBookingForm.get("seat_no").setValue(seatNumbers.join(","));
  }

  onchecked(isChecked: boolean) {
    if (isChecked) {
      const bookingPersonName = this.addBookingForm.get(
        "booking_person_name"
      ).value;

      const control = this.addBookingForm.get("PassengerDetail") as FormArray;
      if (control.length > 0) {
        const firstPassengerDetail = control.at(0) as FormGroup;
        firstPassengerDetail.get("Passenger_name").setValue(bookingPersonName);
      }
    } else {
      const control = this.addBookingForm.get("PassengerDetail") as FormArray;
      if (control.length > 0) {
        const firstPassengerDetail = control.at(0) as FormGroup;
        firstPassengerDetail.get("Passenger_name").setValue("");
      }
    }
  }

  generateSeatChartStyles(numericValue: number) {
    const styleElement = document.createElement("style");
    styleElement.innerHTML = `
      .seat:nth-child(${numericValue}) {
          margin-right: 137px;
      }
      .cabin .row:nth-last-child(2) .seats .seat:nth-child(${numericValue}) {
        margin-right:0;
      }
    `;
    document.head.appendChild(styleElement);
  }

  getAlphabetValue(char: string): number {
    return char.charCodeAt(0) - "A".charCodeAt(0) + 1;
  }

  generateSeatChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(this.totalColumn.match(/\d+/)[0]);
        this.generateSeatChartStyles(numericValue);
        this.resultOfColumn = eval(this.totalColumn) + 1;
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSeatChartStyles(2);
      this.resultOfColumn = 5;
    }

    const pattern = /^([a-zA-Z]) ?\-? ?([a-zA-Z]) ?& ?(\d+ to \d+)$/;
    const matches = this.totalSeats.match(pattern);

    if (matches) {
      const startChar = matches[1];
      const endChar = matches[2];
      const startCharValue = this.getAlphabetValue(startChar);
      const endCharValue = this.getAlphabetValue(endChar);
      const startNumber = parseInt(matches[3].split(" to ")[0]);
      const endNumber = parseInt(matches[3].split(" to ")[1]);
      const totalSeatsCount = endNumber + endCharValue;
      const totalRows = Math.ceil(totalSeatsCount / seatsPerRow);
      let currentSeat = startNumber;
      this.character = startChar;
      try {
        for (let i = 0; i < totalRows; i++) {
          const row: Array<string | number> = [];
          for (let j = 0; j < seatsPerRow; j++) {
            if (this.character <= endChar) {
              row.push(this.character);
              this.getBookSeatData(this.character);
              this.character = String.fromCharCode(
                this.character.charCodeAt(0) + 1
              );
            } else if (currentSeat <= endNumber - this.resultOfColumn) {
              row.push(currentSeat);
              this.getBookSeatData(currentSeat);
              currentSeat++;
            } else {
              seatsPerRow = this.resultOfColumn;
              if (currentSeat <= endNumber) {
                row.push(currentSeat);
                this.getBookSeatData(currentSeat);
                currentSeat++;
              }
            }
          }
          this.seatChart.push(row);
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      const totalRows = Math.ceil(this.totalSeats / seatsPerRow);

      let currentSeat = 1;

      try {
        for (let i = 0; i < totalRows; i++) {
          const row: Array<string | number> = [];
          for (let j = 0; j < seatsPerRow; j++) {
            if (currentSeat <= this.totalSeats - this.resultOfColumn) {
              row.push(currentSeat);
              this.getBookSeatData(currentSeat);
              currentSeat++;
            } else {
              seatsPerRow = this.resultOfColumn;
              if (currentSeat <= this.totalSeats) {
                row.push(currentSeat);
                this.getBookSeatData(currentSeat);
                currentSeat++;
              }
            }
          }
          this.seatChart.push(row);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  generateUpperdeckSeatChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.upper_deck_totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(
          this.upper_deck_totalColumn.match(/\d+/)[0]
        );
        this.generateSeatChartStyles(numericValue);
        this.resultOfColumn = eval(this.upper_deck_totalColumn) + 1;
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSeatChartStyles(2);
      this.resultOfColumn = 5;
    }

    const pattern = /^([a-zA-Z]) ?\-? ?([a-zA-Z]) ?& ?(\d+ to \d+)$/;
    const matches = this.upper_deck_totalSeats.match(pattern);

    if (matches) {
      const startChar = matches[1];
      const endChar = matches[2];
      const startCharValue = this.getAlphabetValue(startChar);
      const endCharValue = this.getAlphabetValue(endChar);
      const startNumber = parseInt(matches[3].split(" to ")[0]);
      const endNumber = parseInt(matches[3].split(" to ")[1]);
      const totalSeatsCount = endNumber + endCharValue;
      const totalRows = Math.ceil(totalSeatsCount / seatsPerRow);
      let currentSeat = startNumber;
      this.character = startChar;
      try {
        for (let i = 0; i < totalRows; i++) {
          const row: Array<string | number> = [];
          for (let j = 0; j < seatsPerRow; j++) {
            if (this.character <= endChar) {
              row.push(`UP${this.character}`);
              this.getBookSeatData(`UP${this.character}`);
              this.character = String.fromCharCode(
                this.character.charCodeAt(0) + 1
              );
            } else if (currentSeat <= endNumber - this.resultOfColumn) {
              row.push(`UP${currentSeat}`);
              this.getBookSeatData(`UP${currentSeat}`);
              currentSeat++;
            } else {
              seatsPerRow = this.resultOfColumn;
              if (currentSeat <= endNumber) {
                row.push(`UP${currentSeat}`);
                this.getBookSeatData(`UP${currentSeat}`);
                currentSeat++;
              }
            }
          }
          this.upperdeckseatChart.push(row);
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      const totalRows = Math.ceil(this.upper_deck_totalSeats / seatsPerRow);

      let currentSeat = 1;

      try {
        for (let i = 0; i < totalRows; i++) {
          const row: Array<string | number> = [];
          for (let j = 0; j < seatsPerRow; j++) {
            if (
              currentSeat <=
              this.upper_deck_totalSeats - this.resultOfColumn
            ) {
              row.push(`UP${currentSeat}`);
              this.getBookSeatData(`UP${currentSeat}`);
              currentSeat++;
            } else {
              seatsPerRow = this.resultOfColumn;
              if (currentSeat <= this.upper_deck_totalSeats) {
                row.push(`UP${currentSeat}`);
                this.getBookSeatData(`UP${currentSeat}`);
                currentSeat++;
              }
            }
          }
          this.upperdeckseatChart.push(row);
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  generateSeatSofaChartStyles(numericValue: number) {
    const styleElement = document.createElement("style");
    styleElement.innerHTML = `
      .seatSofa:nth-child(${numericValue}) {
          margin-right: 100px;
      }
      .cabin .row:nth-last-child(2) .seatSofas .seatSofa:nth-child(${numericValue}) {
        margin-right:0;
      }
    `;
    document.head.appendChild(styleElement);
  }

  generateSeatSofaChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(this.totalColumn.match(/\d+/)[0]);
        this.generateSeatSofaChartStyles(numericValue);
        this.resultOfColumn = eval(this.totalColumn) + 1;
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSeatSofaChartStyles(2);
      this.resultOfColumn = 5;
    }

    const SofaPattern = /^(\d+) ?\+ ?(\d+) ?(Sofa|sofa|SOFA?)?$/;
    const matchResult = this.totalSeats.match(SofaPattern);

    const totalSeatsValue = parseInt(matchResult[1]);
    const totalSofaValue = parseInt(matchResult[2]);
    const totalValue = totalSeatsValue + totalSofaValue;
    const totalRows = Math.ceil(totalValue / seatsPerRow);

    let currentSeat = 1;
    let currentSofa = 1;

    try {
      for (let i = 0; i < totalRows; i++) {
        const row: Array<string | number> = [];
        for (let j = 0; j < seatsPerRow; j++) {
          if (currentSeat <= totalSeatsValue) {
            row.push(currentSeat);
            this.getBookSeatData(currentSeat);
            currentSeat++;
          } else if (currentSofa <= totalSofaValue) {
            seatsPerRow = this.resultOfColumn;
            row.push(`A${currentSofa}`);
            this.getBookSeatData(`A${currentSofa}`);
            currentSofa++;
          }
        }
        this.seatChart.push(row);
      }
    } catch (error) {
      console.log(error);
    }
  }

  generateUpperDeckSeatSofaChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.upper_deck_totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(
          this.upper_deck_totalColumn.match(/\d+/)[0]
        );
        this.generateSeatSofaChartStyles(numericValue);
        this.resultOfColumn = eval(this.upper_deck_totalColumn) + 1;
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSeatSofaChartStyles(2);
      this.resultOfColumn = 5;
    }

    const SofaPattern = /^(\d+) ?\+ ?(\d+) ?(Sofa|sofa|SOFA?)?$/;
    const matchResult = this.upper_deck_totalSeats.match(SofaPattern);

    const totalSeatsValue = parseInt(matchResult[1]);
    const totalSofaValue = parseInt(matchResult[2]);
    const totalValue = totalSeatsValue + totalSofaValue;
    const totalRows = Math.ceil(totalValue / seatsPerRow);

    let currentSeat = 1;
    let currentSofa = 1;

    try {
      for (let i = 0; i < totalRows; i++) {
        const row: Array<string | number> = [];
        for (let j = 0; j < seatsPerRow; j++) {
          if (currentSeat <= totalSeatsValue) {
            row.push(`UP${currentSeat}`);
            this.getBookSeatData(`UP${currentSeat}`);
            currentSeat++;
          } else if (currentSofa <= totalSofaValue) {
            seatsPerRow = this.resultOfColumn;
            row.push(`UPA${currentSofa}`);
            this.getBookSeatData(`UPA${currentSofa}`);
            currentSofa++;
          }
        }
        this.upperdeckseatChart.push(row);
      }
    } catch (error) {
      console.log(error);
    }
  }

  generateSleeperSeatChartStyles(numericValue: number) {
    const styleElement = document.createElement("style");
    styleElement.innerHTML = `
      // .SleeperBusSeat:nth-child(${numericValue}) {
      //     margin-right: 160px;
      // }
      .SleeperBusSeat:nth-child(1) .description-box-sleeper,
      .SleeperBusSeat:nth-child(3) .description-box-sleeper {
        float: right;
      }
      .SleeperBusSeat:nth-child(2) .description-box-sleeper, 
      .SleeperBusSeat:nth-child(4) .description-box-sleeper {
        float: left;
      }
    `;
    document.head.appendChild(styleElement);
  }

  generateSleeperSeatChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(this.totalColumn.match(/\d+/)[0]);
        this.generateSleeperSeatChartStyles(numericValue);
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSleeperSeatChartStyles(2);
    }

    // const totalRows = Math.ceil(this.totalSeats / seatsPerRow);

    // let currentSeat = 1;

    // try {
    //   for (let i = 0; i < totalRows; i++) {
    //     const row: Array<string | number> = [];
    //     for (let j = 0; j < seatsPerRow; j++) {
    //       if (currentSeat <= this.totalSeats) {
    //         row.push(currentSeat);
    //         this.getBookSeatData(currentSeat);
    //         currentSeat++;
    //       }
    //     }
    //     this.SleeperBusSeatChart.push(row);
    //   }
    // } catch (error) {
    //   console.log(error);
    // }
  }

  generateUpperDeckSleeperSeatChart() {
    let seatsPerRow: number;

    try {
      const result = eval(this.upper_deck_totalColumn);
      if (!isNaN(result) && isFinite(result)) {
        seatsPerRow = result;
        const numericValue = parseInt(
          this.upper_deck_totalColumn.match(/\d+/)[0]
        );
        this.generateSleeperSeatChartStyles(numericValue);
      } else {
        throw new Error("Invalid result");
      }
    } catch (error) {
      seatsPerRow = 4;
      this.generateSleeperSeatChartStyles(2);
    }

    const totalRows = Math.ceil(this.upper_deck_totalSeats / seatsPerRow);

    let currentSeat = 1;

    try {
      for (let i = 0; i < totalRows; i++) {
        const row: Array<string | number> = [];
        for (let j = 0; j < seatsPerRow; j++) {
          if (currentSeat <= this.upper_deck_totalSeats) {
            row.push(`UP${currentSeat}`);
            this.getBookSeatData(`UP${currentSeat}`);
            currentSeat++;
          }
        }
        this.SleeperUpperDeckBusSeatChart.push(row);
      }
    } catch (error) {
      console.log(error);
    }
  }

  addBooking() {
    this.submitted = true;
    // if (this.addBookingForm.invalid) {
    //   return;
    // }

    if (this.addBookingForm.value.PassengerDetail.length === 0) {
      this.alertService.error("Please select seat.", "", {
        progressBar: true,
        positionClass: "toast-top-center"
      });
      return;
    }

    this.countSeatNumbers();

    this.addBookingForm.patchValue({
      tour_number: this.tour_number
    });

    this.addBookingForm.get("user_id").setValue(this.loggedUser.id);

    let formValue = this.addBookingForm.value;
    formValue.booking_pricing_details =
      formValue.booking_pricing_details.filter(
        (item: any) => item.quantity && item.price // only keep filled rows
      );

    this.rest.create("seat_chart/create", formValue).then(
      (result: any) => {
        const selectedSeats = this.addBookingForm.value.seat_no.split(",");

        selectedSeats.forEach((seat: string) => {
          this.rest.create("seat-unlock", {
            seat_no: seat,
            tour_date_id: this.tourdatesDetails.id,
            user_id: this.loggedUser.id
          });
        });

        this.alertService.success(result.message, "", {
          progressBar: true,
          positionClass: "toast-top-center"
        });

        this.getLockedSeats(); // refresh UI

        const seatChartId = result.seat_chart_id || result.seat_chart_ids?.[0];

        if (seatChartId) {
          this.router.navigateByUrl(`/tour/receipt/${seatChartId}`);
        } else {
          this.router.navigateByUrl("/tour/list");
        }
      },
      (err) => {
        this.handleErrorResponse(err);
      }
    );

    // this.rest
    //   .create(
    //     "booking_master/create",
    //     this.addBookingForm.value.PassengerDetail
    //   )
    //   .then(
    //     (result: any) => {
    //       // this.alertService.success(result.message, "", {
    //       //   progressBar: true,
    //       //   positionClass: "toast-top-center",
    //       // });
    //       this.router.navigateByUrl("/tour/list");
    //     },
    //     (err) => {
    //       this.handleErrorResponse(err);
    //     }
    //   );
  }
  handleErrorResponse(err) {
    switch (err["status"]) {
      case 300:
      case 401:
        if (err.error) {
          for (var row in err.error) {
            this.alertService.error(err.error[row].message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
            });
          }
        }
        break;
      case 422:
        if (err.error) {
          for (var row in err.error) {
            this.alertService.error(err.error[row].message, "", {
              progressBar: true,
              positionClass: "toast-top-center"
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
              positionClass: "toast-top-center"
            });
          }
        }
        break;
    }
  }
}
