import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TourRoutingModule } from "./tour-routing.module";
import { TourCreateComponent } from "./tour-create/tour-create.component";
import { TourEditComponent } from "./tour-edit/tour-edit.component";
import { TourListComponent } from "./tour-list/tour-list.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { TourDetailComponent } from "./tour-detail/tour-detail.component";
import { SeatChartComponent } from "./seat-chart/seat-chart.component";
import { PassengerListComponent } from "./passenger-list/passenger-list.component";
import { HbtmComponent } from "./hbtm/hbtm.component";
import { TourRateComponent } from "./tour-rate/tour-rate.component";
import { TourItineraryComponent } from "./tour-itinerary/tour-itinerary.component";
import { TourDatesComponent } from "./tour-dates/tour-dates.component";
import { OutstandingComponent } from "./outstanding/outstanding.component";
import { BookingComponent } from './booking/booking.component';
import { ReceiptComponent } from './receipt/receipt.component';
import { ReceiptListComponent } from './receipt-list/receipt-list.component';
@NgModule({
  declarations: [
    TourCreateComponent,
    TourEditComponent,
    TourListComponent,
    TourDetailComponent,
    SeatChartComponent,
    PassengerListComponent,
    HbtmComponent,
    TourRateComponent,
    TourItineraryComponent,
    TourDatesComponent,
    OutstandingComponent,
    BookingComponent,
    ReceiptComponent,
    ReceiptListComponent,
  ],
  imports: [
    CommonModule,
    TourRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
})
export class TourModule {}
