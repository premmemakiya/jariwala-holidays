import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { CookRoutingModule } from "./cook-routing.module";
import { CookCreateComponent } from "./cook-create/cook-create.component";
import { CookListComponent } from "./cook-list/cook-list.component";
import { CookEditComponent } from "./cook-edit/cook-edit.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [CookCreateComponent, CookListComponent, CookEditComponent],
  imports: [
    CommonModule,
    CookRoutingModule,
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
export class CookModule {}
