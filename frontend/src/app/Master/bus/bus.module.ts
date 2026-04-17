import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { BusRoutingModule } from "./bus-routing.module";
import { BusCreateComponent } from "./bus-create/bus-create.component";
import { BusListComponent } from "./bus-list/bus-list.component";
import { BusEditComponent } from "./bus-edit/bus-edit.component";
import { BusDetailComponent } from "./bus-detail/bus-detail.component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { DataTablesModule } from "angular-datatables";

@NgModule({
  declarations: [
    BusCreateComponent,
    BusListComponent,
    BusEditComponent,
    BusDetailComponent,
  ],
  imports: [
    CommonModule,
    BusRoutingModule,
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
export class BusModule {}
