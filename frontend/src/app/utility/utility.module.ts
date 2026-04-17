import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { MatchHeightModule } from "../shared/directives/match-height.directive";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { NgSelectModule } from "@ng-select/ng-select";
import { DataTablesModule } from "angular-datatables";
import { TranslateModule } from "@ngx-translate/core";

import { UtilityRoutingModule } from "./utility-routing.module";
import { UtilityComponent } from "./utility/utility.component";

@NgModule({
  declarations: [UtilityComponent],
  imports: [
    CommonModule,
    UtilityRoutingModule,
    NgbModule,
    MatchHeightModule,
    FormsModule,
    ReactiveFormsModule,
    NgxMaskModule.forRoot({}),
    UiSwitchModule,
    NgSelectModule,
    DataTablesModule,
    TranslateModule,
  ],
  exports: [TranslateModule],
})
export class UtilityModule {}
