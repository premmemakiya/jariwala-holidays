import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TransactionTypeRoutingModule } from "./transaction-type-routing.module";
import { TransactionTypeCreateComponent } from "./transaction-type-create/transaction-type-create.component";
import { TransactionTypeListComponent } from "./transaction-type-list/transaction-type-list.component";
import { TransactionTypeEditComponent } from "./transaction-type-edit/transaction-type-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [
    TransactionTypeCreateComponent,
    TransactionTypeListComponent,
    TransactionTypeEditComponent,
  ],
  imports: [
    CommonModule,
    TransactionTypeRoutingModule,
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
export class TransactionTypeModule {}
