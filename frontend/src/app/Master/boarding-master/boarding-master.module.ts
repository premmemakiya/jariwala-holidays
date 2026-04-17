import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { BoardingMasterRoutingModule } from "./boarding-master-routing.module";
import { BoardingMasterCreateComponent } from "./boarding-master-create/boarding-master-create.component";
import { BoardingMasterListComponent } from "./boarding-master-list/boarding-master-list.component";
import { BoardingMasterEditComponent } from "./boarding-master-edit/boarding-master-edit.component";
import { BoardingMasterDetailComponent } from "./boarding-master-detail/boarding-master-detail.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [
    BoardingMasterCreateComponent,
    BoardingMasterListComponent,
    BoardingMasterEditComponent,
    BoardingMasterDetailComponent,
  ],
  imports: [
    CommonModule,
    BoardingMasterRoutingModule,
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
export class BoardingMasterModule {}
