import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ReceiptNoteRoutingModule } from "./receipt-note-routing.module";
import { CreateComponent } from "./create/create.component";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { QuillModule } from "ngx-quill";

@NgModule({
  declarations: [CreateComponent],
  imports: [
    CommonModule,
    ReceiptNoteRoutingModule,
    QuillModule.forRoot(),
    DataTablesModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule
  ]
})
export class ReceiptNoteModule {}
