import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TourRouteRoutingModule } from "./tour-route-routing.module";
import { TourRouteCreateComponent } from "./tour-route-create/tour-route-create.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [TourRouteCreateComponent],
  imports: [
    CommonModule,
    TourRouteRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule.forRoot({}),

    UiSwitchModule,
  ],
})
export class TourRouteModule {}
