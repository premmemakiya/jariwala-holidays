import { Component, OnInit, ViewChild } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";
import { TranslateService } from "@ngx-translate/core";
import jsPDF from "jspdf";
import "jspdf-autotable";

@Component({
  selector: "app-package-booking-edit",
  templateUrl: "./package-booking-edit.component.html",
  styleUrls: ["./package-booking-edit.component.scss"],
})
export class PackageBookingEditComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  editPackageBookingForm: FormGroup;
  mealPlanData: any;
  vehicleData: any;
  resultData: any;
  packageCategoryData = [{ name: "Domestic" }, { name: "International" }];
  acData = [{ name: "Ac" }, { name: "Non-Ac" }];
  dipartsByData = [
    { name: "By Train" },
    { name: "By Air" },
    { name: "By Bus" },
  ];
  PricingType = [
    { name: "Couple Seat" },
    { name: "Extra Adult Seat (Above 8 Years)" },
    { name: "Extra Child Seat (Below 8 Years)" },
  ];
  package: any;
  id: any;
  package_id: any;
  packageIternary: any;
  packageDetails: any;
  packageRate: any;
  placeholders: any = {};

  constructor(
    private rest: RestService,
    private router: Router,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit() {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.route.params.subscribe((params) => {
          this.id = +params["id"];
        });
        this.rest.edit("package_booking/edit/" + this.id).then(
          (result: any) => {
            this.editPackageBookingForm.patchValue(result);
            this.getIternaryValue(result);
            this.resultData = result;
            this.package_id = result.package_id;
          },
          (err) => {
            this.handleErrors(err);
          }
        );
        this.getMealPlan();
        this.getvehicles();
        this.getPackege();
      },
      (err) => {
        this.handleErrors(err);
      }
    );

    this.editPackageBookingForm = this.formBuilder.group({
      package_id: [, Validators.required],
      booking_handle_by: [],
      booking_date: [, Validators.required],
      package_date: [, Validators.required],
      days: [, Validators.required],
      package_category: [, Validators.required],
      vehicles: [],
      check_in_date: [],
      diparts_by: [],
      train_no: [],
      flight_no: [],
      bus_no: [],
      pick_up_date: [],
      pick_up_time: [],
      pick_up_station: [],
      nights: [],
      meal_plan: [],
      ac_nonac: [, Validators.required],
      check_out_date: [],
      coach_no: [],
      drop_date: [],
      drop_time: [],
      drop_station: [],
      customer_name: [, Validators.required],
      address: [],
      mobile_no: [, Validators.required],
      phone_no: [],
      email: [, Validators.required],
      total_rooms: [],
      total_extra_bed: [],
      remarks: [],
      couple_seat: [],
      couple_seat_rate: [],
      couple_seat_totalamount: [],
      extraadult_seat: [],
      extraadult_seat_rate: [],
      extraadult_seat_totalamount: [],
      extrachild_seat: [],
      extrachild_seat_rate: [],
      extrachild_seat_totalamount: [],
      total_amount: [],
      gst: [],
      discount: [],
      commission: [],
      extra: [],
      grand_total: [],
      advance_amount: [],
      balance_amount: [],
    });

    this.editPackageBookingForm
      .get("couple_seat")
      .valueChanges.subscribe(() => {
        this.calculateSeatAmount(
          "couple_seat",
          "couple_seat_rate",
          "couple_seat_totalamount"
        );
      });

    this.editPackageBookingForm
      .get("extraadult_seat")
      .valueChanges.subscribe(() => {
        this.calculateSeatAmount(
          "extraadult_seat",
          "extraadult_seat_rate",
          "extraadult_seat_totalamount"
        );
      });

    this.editPackageBookingForm
      .get("extrachild_seat")
      .valueChanges.subscribe(() => {
        this.calculateSeatAmount(
          "extrachild_seat",
          "extrachild_seat_rate",
          "extrachild_seat_totalamount"
        );
      });

    this.editPackageBookingForm.valueChanges.subscribe(() => {
      this.calculateTotalAmount();
    });
    this.editPackageBookingForm
      .get("package_date")
      .valueChanges.subscribe(() => {
        this.getpackageRate();
      });
    this.editPackageBookingForm
      .get("package_category")
      .valueChanges.subscribe(() => {
        this.getpackageRate();
      });
    this.editPackageBookingForm.get("ac_nonac").valueChanges.subscribe(() => {
      this.getpackageRate();
    });
  }

  get f() {
    return this.editPackageBookingForm.controls;
  }

  getIternaryValue(data) {
    this.rest.edit("package/detail/" + data.package_id).then(
      (result: any) => {
        this.packageDetails = result;
        this.rest
          .edit("packageiternary/" + this.packageDetails.package_id)
          .then(
            (result: any) => {
              this.packageIternary = result;
              this.getpackageRate();
            },
            (err) => {
              this.handleErrors(err);
            }
          );
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  getpackageRate() {
    this.clearPlaceholders();

    this.rest.edit("packagerate/" + this.packageDetails.package_id).then(
      (result: any) => {
        this.packageRate = result;
        const packageCategory =
          this.editPackageBookingForm.get("package_category").value;
        const acNonAc = this.editPackageBookingForm.get("ac_nonac").value;
        const packageDate = new Date(
          this.editPackageBookingForm.get("package_date").value
        );

        const matchedRates = result.filter((rate) => {
          const fromDate = new Date(rate.fromdate);
          const toDate = new Date(rate.todate);

          return (
            rate.type === packageCategory &&
            rate.ac_nonac === acNonAc &&
            packageDate >= fromDate &&
            packageDate <= toDate
          );
        });

        if (matchedRates.length) {
          const ratePriceMap = new Map<
            number,
            { price: number; from_date: string; to_date: string }
          >();
          matchedRates.forEach((rate) => {
            ratePriceMap.set(rate.pricing_type, {
              price: rate.price,
              from_date: rate.fromdate,
              to_date: rate.todate,
            });
          });

          this.setFormValues(this.PricingType, ratePriceMap);
        } else {
          this.clearPlaceholders();
          console.warn("No rates found matching the criteria.");
        }
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  setFormValues(
    pricingTypeData: any[],
    ratePriceMap: Map<
      number,
      { price: number; from_date: string; to_date: string }
    >
  ) {
    this.clearPlaceholders();

    pricingTypeData.forEach((pricingType) => {
      const rateInfo = ratePriceMap.get(pricingType.name);

      if (rateInfo) {
        const { price } = rateInfo;

        switch (pricingType.name.trim()) {
          case "Couple Seat":
            this.placeholders.couple_seat_rate = `${price}`;
            break;
          case "Extra Adult Seat (Above 8 Years)":
            this.placeholders.extraadult_seat_rate = `${price}`;
            break;
          case "Extra Child Seat (Below 8 Years)":
            this.placeholders.extrachild_seat_rate = `${price}`;
            break;
          default:
            console.warn(`Unhandled pricing type: ${pricingType.name}`);
        }
      } else {
        console.warn(
          `No matching rate found for pricing type: ${pricingType.pricing_type}`
        );
      }
    });
  }

  clearPlaceholders() {
    this.placeholders.couple_seat_rate = "";
    this.placeholders.extraadult_seat_rate = "";
    this.placeholders.extrachild_seat_rate = "";
  }

  generatePDF() {
    const doc = new jsPDF();
    const subheadingColor = "#004d80";
    const logo = new Image();
    logo.src = "assets/img/logo.png";
    logo.onload = () => {
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();

      // Add Logo with extra top margin
      const maxLogoWidth = 50;
      const maxLogoHeight = 12.5;

      let logoWidth = logo.width;
      let logoHeight = logo.height;

      const widthRatio = maxLogoWidth / logoWidth;
      const heightRatio = maxLogoHeight / logoHeight;
      const scalingRatio = Math.min(widthRatio, heightRatio);
      const selectedPackage =
        this.package[
          Number(this.editPackageBookingForm.get("package_id").value) - 1
        ];
      logoWidth *= scalingRatio;
      logoHeight *= scalingRatio;

      const logoX = 20;
      const logoY = 20; // Increased top margin for better spacing

      doc.addImage(logo, "PNG", logoX, logoY, logoWidth, logoHeight);
      doc.setFontSize(18);
      doc.setTextColor("#002e4d");
      doc.setFont("helvetica", "bold");
      doc.text("Package Booking Report", pageWidth - 58, logoY + 10, {
        align: "center",
      });

      // doc.stroke(); // Set the stroke color to red
      doc.line(20, 40, pageWidth - 20, 40);

      // --------- Package Title --------------
      doc.setFontSize(18);
      doc.setTextColor("#0099ff");
      doc.setFont("helvetica", "bold");
      doc.text(
        `${selectedPackage.package_name.toUpperCase()}`,
        pageWidth / 2,
        50,
        { align: "center" }
      );
      //  ---------------------------------
      let y = 60;
      // -------- Customer Details--------
      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Customer Details ".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);

      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");

      const customerDetails = [
        {
          key: "Reciept No",
          value:
            this.editPackageBookingForm.get("receipt_no").value || "--Na--",
        },
        {
          key: "Name",
          value:
            this.editPackageBookingForm.get("customer_name").value || "--Na--",
        },

        {
          key: "Phone no",
          value: `${
            this.editPackageBookingForm.get("phone_no").value || "--Na--"
          } / ${
            this.editPackageBookingForm.get("mobile_no").value || "--Na--"
          }`,
        },
        {
          key: "email",
          value: this.editPackageBookingForm.get("email").value || "--Na--",
        },
        {
          key: "Address",
          value: `${
            this.editPackageBookingForm.get("address").value || "--Na--"
          } `,
        },
      ];

      customerDetails.forEach((detail, index) => {
        doc.text(`${detail.key}: ${detail.value}`, 20, y + 10 + index * 8);
      });
      // y += 45;
      y += Math.ceil(customerDetails.length / 2) * 8 + 30;

      // ---------------------------------

      // ------------- Basic Package ------------
      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Package Details ".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);
      y += 5;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");
      const packageBasicDetails = [
        {
          key: "Traveling Date",
          value:
            this.editPackageBookingForm.get("package_date").value || "--Na--",
        },
        {
          key: "Duration",
          value: `${this.editPackageBookingForm.get("days").value || 0} Days ${
            this.editPackageBookingForm.get("nights").value || 0
          } Nights `,
        },
        {
          key: "Guest",
          value: `${
            this.editPackageBookingForm.get("couple_seat").value +
              this.editPackageBookingForm.get("extraadult_seat").value ||
            "--Na--"
          } Adults ${
            this.editPackageBookingForm.get("extrachild_seat").value || "--Na--"
          } Children `,
        },
        {
          key: "Room",
          value:
            this.editPackageBookingForm.get("total_rooms").value || "--Na--",
        },
        {
          key: "Meal",
          value: this.editPackageBookingForm.get("meal_plan").value || "--Na--",
        },
      ];

      packageBasicDetails.forEach((detail, index) => {
        doc.text(`${detail.key}: ${detail.value}`, 20, y + 10 + index * 8);
      });
      y += 55;

      // -----------------------------------------
      // -----------Pricing------------------

      let fontsize = 12;
      let coupleCost = `Package couple Cost: ${
        this.editPackageBookingForm.get("couple_seat_rate").value
      }/- Per Couple`;
      // doc.setFillColor("yellow");
      // doc.rect(18, 135, 90, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.text(coupleCost, 20, y);
      y += 5;
      let letter1 = `Package adult cost: ${
        this.editPackageBookingForm.get("extraadult_seat_rate").value
      }/- Per Person`;
      // doc.setFillColor("yellow");
      // doc.rect(18, 135, 90, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.text(`${letter1}`, 20, y);

      y += 5;
      const letter2 = `under 08 years child Cost: ${
        this.editPackageBookingForm.get("extrachild_seat_rate").value
      }/- Per child`;
      // doc.setFillColor("yellow");
      // doc.rect(18, 141, 90, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.text(`${letter2}`, 20, y);

      y += 10;

      // ----------------------------------
      // -----------------HOTEL -----------------

      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Hotel".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);

      // y += 3;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");

      this.packageIternary.forEach((detail, index) => {
        doc.text(
          `${detail.night_hold} night - ${detail.place} : ${detail.hotel_name}`,
          20,
          y + 10 + index * 8
        );
      });
      y += Math.ceil(this.packageIternary.length / 2) * 8 + 20;
      if (pageHeight < y) {
        doc.addPage();
        y = 20;
      }
      // -----------Flight ------------------
      let travelBy = "";
      let flightDetails = "";
      if (this.editPackageBookingForm.get("diparts_by").value == "By Train") {
        travelBy = "Train Details";
        flightDetails = `Train No : ${
          this.editPackageBookingForm.get("train_no").value + "\n"
        }Station : ${this.editPackageBookingForm.get("pick_up_station").value}`;
      } else if (
        this.editPackageBookingForm.get("diparts_by").value == "By Air"
      ) {
        travelBy = "Flight Details";
        flightDetails = `Flight No : ${
          this.editPackageBookingForm.get("flight_no").value + "\n"
        }Airport Name : ${
          this.editPackageBookingForm.get("pick_up_station").value
        }`;
      } else if (
        this.editPackageBookingForm.get("diparts_by").value == "By Bus"
      ) {
        travelBy = "Bus Details";
        flightDetails = `Bus No : ${
          this.editPackageBookingForm.get("bus_no").value + "\n"
        }Pick up point : ${
          this.editPackageBookingForm.get("pick_up_station").value
        }`;
      }

      const flightDateAndTime = `${"\n"}Date : ${
        this.editPackageBookingForm.get("pick_up_date").value + "\n"
      }Time : ${this.editPackageBookingForm.get("pick_up_time").value}\n`;

      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text(travelBy.toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);
      y += 10;
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");
      doc.text(flightDetails + flightDateAndTime, 20, y);
      y += 30;
      if (pageHeight < y + 10) {
        doc.addPage();
        y = 20;
      }
      // ----------------------------------------
      // doc.addPage();

      // // -------------Intinerary --------------
      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Itinerary".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);

      y += 3;
      // DATA
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");

      this.packageIternary.forEach((detail, index) => {
        doc.text(
          `Day ${detail.index_no}- ${detail.place} : ${detail.iternary}`,
          20,
          y + 10 + index * 8
        );
      });
      y += Math.ceil(this.packageIternary.length / 2) * 8 + 30;
      if (pageHeight < y + 10) {
        doc.addPage();
        y = 20;
      }

      // //  -------------------------------------------

      // // ------------Package Inclusion -----------------

      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Package Inclusion".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);
      y += 10;
      const packageIncluded = this.stripHtmlTags(selectedPackage.included);
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "nomral");
      packageIncluded.forEach((detail, index) => {
        if (pageHeight < y) {
          doc.addPage();
          y = 20;
        }
        doc.text(`•  ${detail}`, 25, y + 10 + index * 8);
      });
      y += Math.ceil(packageIncluded.length / 2) * 10 + 50;
      if (pageHeight < y + 10) {
        doc.addPage();
        y = 20;
      }

      //  -------------------------------------------

      // ------------Package Exclusion -----------------
      const packageNotIncluded = this.stripHtmlTags(
        selectedPackage.not_included
      );
      let tempY = y;
      if (
        (tempY += Math.ceil(packageNotIncluded.length / 2) * 10 + 50) >
        pageHeight
      ) {
        doc.addPage();
        y = 20;
      }
      doc.setFontSize(12);
      doc.setTextColor(subheadingColor);
      doc.setFont("helvetica", "bold");
      doc.text("Package Exclusion".toUpperCase(), 20, y);
      doc.line(20, y + 2, 35, y + 2);
      y += 10;

      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont("helvetica", "normal");
      packageNotIncluded.forEach((detail, index) => {
        doc.text(`• ${detail}`, 25, y + 10 + index * 8);
        if (pageHeight < y + 10) {
          doc.addPage();
          y = 20;
        }
      });
      // y += 20;
      y += Math.ceil(packageIncluded.length / 2) * 10 + 50;

      doc.setFontSize(14);
      doc.setTextColor("#808080");
      doc.setFont("Courier New", "bold");
      doc.text("Thank You".toUpperCase(), pageWidth / 2 - 20, y);

      doc.save(`package_booking_report.pdf`);
    };
  }
  stripHtmlTags(input: string) {
    // const doc = new DOMParser().parseFromString(input, "text/html");
    // return doc.body.textContent || "";
    const parser = new DOMParser();
    const doc = parser.parseFromString(input, "text/html");

    const listItems = doc.querySelectorAll("li");
    const stringArray = [];

    listItems.forEach((item) => {
      stringArray.push(item.textContent);
    });

    return stringArray;
  }

  getMealPlan() {
    this.rest.getDatatable("meal_plan", this.mealPlanData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.mealPlanData = result;
        } else if (result && Array.isArray(result.data)) {
          this.mealPlanData = result.data;
        } else {
          this.mealPlanData = [];
        }
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  getPackege() {
    this.rest.getDatatable("package", this.package).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.package = result;
        } else if (result && Array.isArray(result.data)) {
          this.package = result.data;
        } else {
          this.package = [];
        }
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  getvehicles() {
    this.rest.getDatatable("vehicle", this.vehicleData).then(
      (result: any) => {
        if (Array.isArray(result)) {
          this.vehicleData = result;
        } else if (result && Array.isArray(result.data)) {
          this.vehicleData = result.data;
        } else {
          this.vehicleData = [];
        }
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  calculateSeatAmount(
    seatControl: string,
    rateControl: string,
    totalAmountControl: string
  ) {
    const seat = +this.editPackageBookingForm.get(seatControl).value || 0;
    const rate = +this.editPackageBookingForm.get(rateControl).value || 0;

    const totalAmount = seat * rate;

    this.editPackageBookingForm.patchValue({
      [totalAmountControl]: totalAmount.toFixed(2),
    });

    this.calculateTotalAmount();
  }

  calculateTotalAmount() {
    const seatControls = [
      "couple_seat_totalamount",
      "extraadult_seat_totalamount",
      "extrachild_seat_totalamount",
    ];

    let totalAmount = 0;

    seatControls.forEach((control) => {
      totalAmount += +this.editPackageBookingForm.get(control).value || 0;
    });

    const gstRate = 0.18;

    const gst = totalAmount * gstRate;
    const commission = +this.editPackageBookingForm.get("commission").value;
    const extra = +this.editPackageBookingForm.get("extra").value;
    const advance_amount =
      +this.editPackageBookingForm.get("advance_amount").value;
    const balance_amount =
      +this.editPackageBookingForm.get("balance_amount").value;

    const discount = this.editPackageBookingForm.get("discount").value || 0;

    const grandTotal = totalAmount + gst - discount + commission + extra;

    const balance_amount_value = grandTotal - advance_amount;

    this.editPackageBookingForm.patchValue(
      {
        total_amount: totalAmount.toFixed(2),
        gst: gst.toFixed(2),
        grand_total: grandTotal.toFixed(2),
        balance_amount: balance_amount_value.toFixed(2),
      },
      { emitEvent: false }
    );
  }

  updatePackageBooking() {
    this.submitted = true;
    if (this.editPackageBookingForm.invalid) {
      return;
    }

    // this.generatePDF();
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.editPackageBookingForm
      .get("booking_handle_by")
      .setValue(this.loggedUser.id);

    this.rest
      .update(
        "package_booking/update/" + this.id,
        this.editPackageBookingForm.value
      )
      .then(
        (result: any) => {
          this.alertService.success(result.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
          this.router.navigateByUrl(
            "/package/passenger/" + this.resultData.package_id
          );
        },
        (err) => {
          this.handleErrors(err);
        }
      );
  }

  handleErrors(err) {
    const errors = err.error || [];
    errors.forEach((error) => {
      this.alertService.error(error.message, "", {
        progressBar: true,
        positionClass: "toast-top-center",
      });
    });

    switch (err.status) {
      case 300:
      case 401:
        this.router.navigateByUrl("/package/list");
        break;
      case 422:
        this.router.navigateByUrl("/login");
        break;
      default:
        this.router.navigateByUrl("/package/list");
        break;
    }
  }
}
