import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CreateTermsComponent } from "./create-terms/create-terms.component";
import { TermsEditComponent } from "./terms-edit/terms-edit.component";
import { TermsListComponent } from "./terms-list/terms-list.component";
import { TermsConditionsRoutingModule } from "./terms-conditions-routing.module";
import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { QuillModule } from "ngx-quill";
import { TermsViewComponent } from './terms-view/terms-view.component';

@NgModule({
  declarations: [CreateTermsComponent, TermsEditComponent, TermsListComponent, TermsViewComponent],
  imports: [
    CommonModule,
    FormsModule,
    TermsConditionsRoutingModule,
    QuillModule.forRoot(),
    DataTablesModule,
    TranslateModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
})
export class TermsConditionsModule {}
