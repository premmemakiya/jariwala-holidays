import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PackageRoutingModule } from "./package-routing.module";
import { PackageCreateComponent } from "./package-create/package-create.component";
import { PackageListComponent } from "./package-list/package-list.component";
import { PackageEditComponent } from "./package-edit/package-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { QuillModule } from "ngx-quill";
import { PackageDetailComponent } from "./package-detail/package-detail.component";
import { ImageComponent } from "./image/image.component";
import { PackageIternaryComponent } from "./package-iternary/package-iternary.component";
import { PackageRatesComponent } from "./package-rates/package-rates.component";
import { PassengerListComponent } from "./passenger-list/passenger-list.component";
import { PackageReportComponent } from './package-report/package-report.component';
import { ReceiptComponent } from './receipt/receipt.component';

@NgModule({
  declarations: [
    PackageCreateComponent,
    PackageListComponent,
    PackageEditComponent,
    PackageDetailComponent,
    ImageComponent,
    PackageIternaryComponent,
    PackageRatesComponent,
    PassengerListComponent,
    PackageReportComponent,
    ReceiptComponent,
  ],
  imports: [
    CommonModule,
    PackageRoutingModule,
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
export class PackageModule {}
