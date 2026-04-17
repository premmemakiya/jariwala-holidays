import { Component, OnInit } from "@angular/core";
import { FormBuilder } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { RestService } from "app/services/rest.service";
import { ToastrService } from "ngx-toastr";

@Component({
  selector: "app-outstanding",
  templateUrl: "./outstanding.component.html",
  styleUrls: ["./outstanding.component.scss"],
})
export class OutstandingComponent implements OnInit {
  loggedUser: any;
  dtOptions: DataTables.Settings = {};
  TourData: any;
  tourDetail: any;
  tourDatesList: any[] = []; // list of available dates
  seatChartDetails: any[] = [];
  filteredSeatChartDetails: any[] = [];
  showTable: boolean = false;
  selectedTourDate: string = "";
  searchText: string = "";

  constructor(
    private rest: RestService,
    private router: Router,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private alertService: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.rest.checkAuthentication().then(
      (res) => {
        this.loggedUser = res;
        this.getTour();
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  getTour() {
    this.rest.getDatatable("tourmanagement", this.TourData).then(
      (result: any) => {
        this.TourData = Array.isArray(result) ? result : result?.data || [];
      },
      (err) => {
        this.handleErrors(err);
      }
    );
  }

  onTourSelectionChange(event: any) {
    this.seatChartDetails = [];
    this.filteredSeatChartDetails = [];
    this.showTable = false;
    this.tourDatesList = [];
    this.selectedTourDate = "";

    const selectedTour: any = event;
    this.tourDetail = this.TourData.find(
      (tour) => tour.tour_id === selectedTour.tour_id
    );

    if (selectedTour && selectedTour.tour_id) {
      this.rest.edit("tourdates/" + selectedTour.tour_id).then(
        (result: any) => {
          if (Array.isArray(result)) {
            this.tourDatesList = result.map((d: any) => ({
              ...d,
              formattedDate: this.formatDate(d.dates),
            }));
            console.log(this.tourDatesList);
          }
        },
        (err) => {
          this.handleErrors(err);
        }
      );
    }
  }

  isSuperAdmin(): boolean {
    return (
      this.loggedUser?.role?.includes("Super Admin") ||
      this.loggedUser?.roles?.some((r) => r.name === "Super Admin")
    );
  }

  onTourDateSelectionChange(tourDateData) {
    this.seatChartDetails = [];
    this.filteredSeatChartDetails = [];
    this.showTable = true;
    const selectedDate = this.tourDatesList.find(
      (d) => d.id === tourDateData.id
    );
    this.selectedTourDate = selectedDate ? selectedDate.formattedDate : "";

    if (tourDateData) {
      this.rest.getDatatable("seat_chart/tour/" + tourDateData.id, "").then(
        (result: any) => {
          this.seatChartDetails = result || [];
          if (this.isSuperAdmin()) {
            // ✅ Super Admin → all receipts
            this.filteredSeatChartDetails = [...this.seatChartDetails];
          } else {
            // ✅ Branch / Normal User → only own receipts
            this.filteredSeatChartDetails = this.seatChartDetails.filter(
              (item) => item.user_id === this.loggedUser.id
            );
          }
        },
        (err) => {
          console.error("Error fetching passenger details:", err);
        }
      );
    }
  }

  isPending(balance: any): boolean {
    return Number(balance) != 0;
  }

  filterSeatChartDetails() {
    const text = this.searchText.toLowerCase();
    let data = [...this.seatChartDetails];

    // 🔹 Role based
    if (!this.isSuperAdmin()) {
      data = data.filter((item) => item.user_id === this.loggedUser.id);
    }

    // 🔹 Search
    this.filteredSeatChartDetails = data.filter(
      (item) =>
        item.booking_person_name?.toLowerCase().includes(text) ||
        item.booking_person_mno?.includes(text)
    );
  }

  formatDate(dateString: string): string {
    const dateParts = dateString.split("-");
    return `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;
  }

  handleErrors(err: any) {
    const status = err["status"];
    if (status === 300 || status === 401 || status === 422) {
      this.router.navigateByUrl("/login");
      if (err.error) {
        err.error.forEach((errorMsg: any) => {
          this.alertService.error(errorMsg.message, "", {
            progressBar: true,
            positionClass: "toast-top-center",
          });
        });
      }
    } else {
      this.router.navigateByUrl("/");
    }
  }
}
