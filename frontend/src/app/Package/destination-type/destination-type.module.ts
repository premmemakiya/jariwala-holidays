import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { DestinationTypeRoutingModule } from "./destination-type-routing.module";
import { DestinationTypeListComponent } from "./destination-type-list/destination-type-list.component";
import { DestinationTypeCreateComponent } from "./destination-type-create/destination-type-create.component";
import { DestinationTypeEditComponent } from "./destination-type-edit/destination-type-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
@NgModule({
  declarations: [
    DestinationTypeListComponent,
    DestinationTypeCreateComponent,
    DestinationTypeEditComponent,
  ],
  imports: [
    CommonModule,
    DestinationTypeRoutingModule,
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
export class DestinationTypeModule {}
