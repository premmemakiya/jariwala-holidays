import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TourCreateComponent } from "./tour-create/tour-create.component";
import { TourEditComponent } from "./tour-edit/tour-edit.component";
import { TourListComponent } from "./tour-list/tour-list.component";
import { TourDetailComponent } from "./tour-detail/tour-detail.component";
import { SeatChartComponent } from "./seat-chart/seat-chart.component";
import { PassengerListComponent } from "./passenger-list/passenger-list.component";
import { HbtmComponent } from "./hbtm/hbtm.component";
import { TourItineraryComponent } from "./tour-itinerary/tour-itinerary.component";
import { TourRateComponent } from "./tour-rate/tour-rate.component";
import { TourDatesComponent } from "./tour-dates/tour-dates.component";
import { OutstandingComponent } from "./outstanding/outstanding.component";
import { BookingComponent } from "./booking/booking.component";
import { ReceiptComponent } from "./receipt/receipt.component";
import { ReceiptListComponent } from "./receipt-list/receipt-list.component";
const routes: Routes = [
  {
    path: "create",
    component: TourCreateComponent,
    data: {
      title: "Add Tour",
    },
  },
  {
    path: "list",
    component: TourListComponent,
    data: {
      title: "Tour List",
    },
  },
  {
    path: "edit/:id",
    component: TourEditComponent,
    data: {
      title: "Tour Edit",
    },
  },
  {
    path: "view/:id",
    component: TourDetailComponent,
    data: {
      title: "view Tour Detail",
    },
  },
  {
    path: "seat-chart/:id",
    component: SeatChartComponent,
    data: {
      title: "view Seat Chart",
    },
  },
  {
    path: "passenger-list/:id",
    component: PassengerListComponent,
    data: {
      title: "view Passenger List",
    },
  },
  {
    path: "hbtm/:id",
    component: HbtmComponent,
    data: {
      title: "Hotel Booking Confirmation",
    },
  },
  {
    path: "itinerary/:id",
    component: TourItineraryComponent,
    data: {
      title: "Tour Itinerary",
    },
  },
  {
    path: "rates/:id",
    component: TourRateComponent,
    data: {
      title: "Tour Rates",
    },
  },
  {
    path: "dates/:id",
    component: TourDatesComponent,
    data: {
      title: "Tour Dates",
    },
  },
  {
    path: "booking/:id",
    component: BookingComponent,
    data: {
      title: "Booking",
    },
  },
  {
    path: "outstanding",
    component: OutstandingComponent,
    data: {
      title: "Tour Passenger",
    },
  },
  {
    path: "receipt/:id",
    component: ReceiptComponent,
    data: {
      title: "Tour Book Receipt",
    },
  },
  {
    path: "receipt-list",
    component: ReceiptListComponent,
    data: {
      title: "Receipt List",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourRoutingModule {}
