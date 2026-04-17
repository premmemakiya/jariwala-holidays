import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { StateRoutingModule } from "./state-routing.module";
import { StateCreateComponent } from "./state-create/state-create.component";
import { StateListComponent } from "./state-list/state-list.component";
import { StateEditComponent } from "./state-edit/state-edit.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [StateCreateComponent, StateListComponent, StateEditComponent],
  imports: [
    CommonModule,
    StateRoutingModule,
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
export class StateModule {}
