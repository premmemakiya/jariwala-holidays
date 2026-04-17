import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { InstructionRoutingModule } from "./instruction-routing.module";
import { InstructionCreateComponent } from "./instruction-create/instruction-create.component";
import { InstructionListComponent } from "./instruction-list/instruction-list.component";
import { InstructionEditComponent } from "./instruction-edit/instruction-edit.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { QuillModule } from "ngx-quill";

@NgModule({
  declarations: [
    InstructionCreateComponent,
    InstructionListComponent,
    InstructionEditComponent,
  ],
  imports: [
    CommonModule,
    InstructionRoutingModule,
    QuillModule.forRoot(),
    DataTablesModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
})
export class InstructionModule {}
