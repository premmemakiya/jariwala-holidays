import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PackageBookingRoutingModule } from "./package-booking-routing.module";
import { PackageBookingCreateComponent } from "./package-booking-create/package-booking-create.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { QuillModule } from "ngx-quill";
import { PackageBookingEditComponent } from './package-booking-edit/package-booking-edit.component';
import { PackageBookingDetailComponent } from './package-booking-detail/package-booking-detail.component';

@NgModule({
  declarations: [PackageBookingCreateComponent, PackageBookingEditComponent, PackageBookingDetailComponent],
  imports: [
    CommonModule,
    PackageBookingRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
    QuillModule.forRoot(),
  ],
})
export class PackageBookingModule {}
