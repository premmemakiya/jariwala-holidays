import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TmReportRoutingModule } from "./tm-report-routing.module";
import { TMReportComponent } from "./tm-report/tm-report.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [TMReportComponent],
  imports: [
    CommonModule,
    TmReportRoutingModule,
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
export class TmReportModule {}
