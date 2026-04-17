import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { HotelRoutingModule } from "./hotel-routing.module";
import { HotelListComponent } from "./hotel-list/hotel-list.component";
import { HotelEditComponent } from "./hotel-edit/hotel-edit.component";
import { HotelDetailComponent } from "./hotel-detail/hotel-detail.component";
import { HotelCreateComponent } from "./hotel-create/hotel-create.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [
    HotelListComponent,
    HotelEditComponent,
    HotelDetailComponent,
    HotelCreateComponent,
  ],
  imports: [
    CommonModule,
    HotelRoutingModule,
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
export class HotelModule {}
