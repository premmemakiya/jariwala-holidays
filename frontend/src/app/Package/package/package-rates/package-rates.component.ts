import { Component, OnInit } from "@angular/core";
import { Router, NavigationExtras, ActivatedRoute } from "@angular/router";
import { FormBuilder, FormGroup, Validators, FormArray } from "@angular/forms";
import { NgSelectModule, NgOption } from "@ng-select/ng-select";
import { ToastrService } from "ngx-toastr";
import { RestService } from "app/services/rest.service";

@Component({
  selector: "app-package-rates",
  templateUrl: "./package-rates.component.html",
  styleUrls: ["./package-rates.component.scss"],
})
export class PackageRatesComponent implements OnInit {
  submitted = false;
  loggedUser: any;
  addPackageRatesForm: FormGroup;
  TourNoData: any;
  id: any;
  // PricingTypeData: any;
  PackagetypeData = [{ name: "Domestic" }, { name: "International" }];
  acData = [{ name: "Ac" }, { name: "Non-Ac" }];
  PricingType = [
    { name: "Couple Seat" },
    { name: "Extra Adult Seat (Above 8 Years)" },
    { name: "Extra Child Seat (Below 8 Years)" },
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
        this.getValue();
      },
      (err) => this.handleError(err)
    );
    this.addPackageRatesForm = this.formBuilder.group({
      dates: this.formBuilder.array([]),
    });

    this.addPackageRatesForm.valueChanges.subscribe(() => {
      this.autoAddNewPrice();
    });
  }

  get dates(): FormArray {
    return this.addPackageRatesForm.get("dates") as FormArray;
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
      pricing_type: [price ? price.pricing_type : "", Validators.required],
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
        pricing_type: item.pricing_type,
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

    this.rest.edit("packagerate/" + this.id).then(
      (result: any) => {
        if (result && Array.isArray(result)) {
          this.setFormData(result);
        }
      },
      (err) => this.handleError(err)
    );
  }

  addPackageRates() {
    this.submitted = true;
    const packageRateArray = [];

    this.route.params.subscribe((params) => {
      const package_id = +params["id"];

      this.addPackageRatesForm.get("dates").value.forEach((dateRange) => {
        const { fromdate, todate } = dateRange;

        dateRange.price.forEach((price) => {
          if (
            price.ac_nonac &&
            price.type &&
            price.pricing_type &&
            price.price
          ) {
            packageRateArray.push({
              package_id,
              fromdate,
              todate,
              type: price.type,
              ac_nonac: price.ac_nonac,
              pricing_type: price.pricing_type,
              price: price.price,
            });
          }
        });
      });
    });

    this.rest
      .update("update/package-rate/" + this.id, {
        packagerate: packageRateArray,
      })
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
  private handleError(err: any): void {
    const defaultRoute = "/package/list";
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
