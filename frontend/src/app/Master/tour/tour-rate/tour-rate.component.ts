import { Component, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-tour-rate",
  templateUrl: "./tour-rate.component.html",
  styleUrls: ["./tour-rate.component.scss"],
})
export class TourRateComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addTourRatesForm: FormGroup;
  PricingTypeData: any;
  typeData: any;
  acData = [{ name: "Ac" }, { name: "Non-Ac" }];
  id: number;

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
        this.getValue();
        this.getTourType();
        this.getPricingType();
      },
      (err) => this.handleError(err)
    );
    this.addTourRatesForm = this.formBuilder.group({
      dates: this.formBuilder.array([]),
    });

    this.addTourRatesForm.valueChanges.subscribe(() => {
      this.autoAddNewPrice();
    });
  }

  get dates(): FormArray {
    return this.addTourRatesForm.get("dates") as FormArray;
  }

  addDatesControls(data = null): FormGroup {
    return this.formBuilder.group({
      fromdate: [data ? data.fromdate : "", Validators.required],
      todate: [data ? data.todate : "", Validators.required],
      price: this.formBuilder.array([]),
    });
  }

  addPriceControls(price = null): FormGroup {
    return this.formBuilder.group({
      ac_nonac: [price ? price.ac_nonac : "", Validators.required],
      type: [price ? price.type : "", Validators.required],
      pricing_type_id: [
        price ? price.pricing_type_id : "",
        Validators.required,
      ],
      price: [price ? price.price : "", Validators.required],
    });
  }

  groupDataByDateRange(data: any[]) {
    return data.reduce((acc, item) => {
      const key = `${item.fromdate}_${item.todate}`;
      if (!acc[key]) {
        acc[key] = {
          fromdate: item.fromdate,
          todate: item.todate,
          prices: [],
        };
      }
      acc[key].prices.push({
        ac_nonac: item.ac_nonac,
        type: item.type,
        pricing_type_id: item.pricing_type_id,
        price: item.price,
      });
      return acc;
    }, {});
  }

  addNewDate(): void {
    const dateGroup = this.addDatesControls();
    this.dates.push(dateGroup);
    this.addNewPrice(this.dates.length - 1);
  }

  removeDates(index: number): void {
    this.dates.removeAt(index);
  }

  getPrices(index: number): FormArray {
    return this.dates.at(index).get("price") as FormArray;
  }

  addNewPrice(index: number): void {
    const prices = this.getPrices(index);
    prices.push(this.addPriceControls());
  }

  autoAddNewPrice(): void {
    this.dates.controls.forEach((dateGroup, dateIndex) => {
      const prices = this.getPrices(dateIndex);
      const lastPriceIndex = prices.length - 1;

      if (
        prices.length > 0 &&
        this.isLastPriceFilled(dateIndex, lastPriceIndex)
      ) {
        this.addNewPrice(dateIndex);
      }
    });
  }

  isLastPriceFilled(dateIndex: number, priceIndex: number): boolean {
    const priceForm = this.getPrices(dateIndex).at(priceIndex);
    return priceForm.valid;
  }

  removePrice(index: number, priceIndex: number): void {
    const prices = this.getPrices(index);
    prices.removeAt(priceIndex);
  }

  setFormData(data: any[]) {
    const groupedData = this.groupDataByDateRange(data);
    Object.keys(groupedData).forEach((key) => {
      const dateGroup = groupedData[key];
      const dateFormGroup = this.addDatesControls(dateGroup);
      const priceFormArray = dateFormGroup.get("price") as FormArray;
      dateGroup.prices.forEach((price) => {
        priceFormArray.push(this.addPriceControls(price));
      });
      this.dates.push(dateFormGroup);
    });
  }

  getValue() {
    this.route.params.subscribe((params) => {
      this.id = +params["id"];
    });

    this.rest.edit("tourrate/" + this.id).then(
      (result: any) => {
        if (result && Array.isArray(result)) {
          this.setFormData(result);
        }
      },
      (err) => this.handleError(err)
    );
  }

  getPricingType() {
    this.rest.getDatatable("pricingtype", this.PricingTypeData).then(
      (result: any) => {
        this.PricingTypeData = Array.isArray(result)
          ? result
          : result.data || [];
      },
      (err) => this.handleError(err)
    );
  }

  getTourType() {
    this.rest.getDatatable("tourtypes", this.typeData).then(
      (result: any) => {
        this.typeData = Array.isArray(result) ? result : result.data || [];
      },
      (err) => this.handleError(err)
    );
  }

  addTourRates() {
    this.submitted = true;
    const tourRateArray = [];

    this.route.params.subscribe((params) => {
      const tour_id = +params["id"];

      this.addTourRatesForm.get("dates").value.forEach((dateRange) => {
        const { fromdate, todate } = dateRange;

        dateRange.price.forEach((price) => {
          if (
            price.ac_nonac &&
            price.type &&
            price.pricing_type_id &&
            price.price
          ) {
            tourRateArray.push({
              tour_id,
              fromdate,
              todate,
              type: price.type,
              ac_nonac: price.ac_nonac,
              pricing_type_id: price.pricing_type_id,
              price: price.price,
            });
          }
        });
      });

      this.rest
        .update("update/rate/" + tour_id, { tourrate: tourRateArray })
        .then(
          (result: any) => {
            this.alertService.success(result.message, "", {
              progressBar: true,
              positionClass: "toast-top-center",
            });
            this.router.navigateByUrl("/tour/list");
          },
          (err) => this.handleError(err)
        );
    });
  }

  private handleError(err: any): void {
    const defaultRoute = "/tour/list";
    if (err.error) {
      for (const row in err.error) {
        if (err.error[row].message) {
          this.alertService.error(err.error[row].message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
        }
      }
    }
    this.router.navigateByUrl(defaultRoute);
  }
}
