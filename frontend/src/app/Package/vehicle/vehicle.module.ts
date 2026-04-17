import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { VehicleRoutingModule } from "./vehicle-routing.module";
import { VehicleCreateComponent } from "./vehicle-create/vehicle-create.component";
import { VehicleListComponent } from "./vehicle-list/vehicle-list.component";
import { VehicleEditComponent } from "./vehicle-edit/vehicle-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [
    VehicleCreateComponent,
    VehicleListComponent,
    VehicleEditComponent,
  ],
  imports: [
    CommonModule,
    VehicleRoutingModule,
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
export class VehicleModule {}
