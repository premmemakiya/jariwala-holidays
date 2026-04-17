import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { DASheetRoutingModule } from "./da-sheet-routing.module";
import { DaSheetCreateComponent } from "./da-sheet-create/da-sheet-create.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [DaSheetCreateComponent],
  imports: [
    CommonModule,
    DASheetRoutingModule,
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
export class DASheetModule {}
