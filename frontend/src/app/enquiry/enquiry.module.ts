import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { EnquiryRoutingModule } from "./enquiry-routing.module";
import { EnquiryCreateComponent } from "./enquiry-create/enquiry-create.component";
import { EnquiryEditComponent } from "./enquiry-edit/enquiry-edit.component";
import { EnquiryListComponent } from "./enquiry-list/enquiry-list.component";
import { EnquiryViewComponent } from "./enquiry-view/enquiry-view.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { TranslateService } from "@ngx-translate/core";

@NgModule({
  declarations: [
    EnquiryCreateComponent,
    EnquiryEditComponent,
    EnquiryListComponent,
    EnquiryViewComponent,
  ],
  imports: [
    CommonModule,
    EnquiryRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
  providers: [TranslateService],
})
export class EnquiryModule {}
