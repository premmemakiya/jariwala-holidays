import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { RouteProgramRoutingModule } from "./route-program-routing.module";
import { RouteProgramViewComponent } from "./route-program-view/route-program-view.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
@NgModule({
  declarations: [RouteProgramViewComponent],
  imports: [
    CommonModule,
    RouteProgramRoutingModule,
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
export class RouteProgramModule {}
