import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TransactionTypeCreateComponent } from "./transaction-type-create/transaction-type-create.component";
import { TransactionTypeListComponent } from "./transaction-type-list/transaction-type-list.component";
import { TransactionTypeEditComponent } from "./transaction-type-edit/transaction-type-edit.component";
const routes: Routes = [
  {
    path: "create",
    component: TransactionTypeCreateComponent,
    data: {
      title: "Add Transaction Type",
    },
  },
  {
    path: "list",
    component: TransactionTypeListComponent,
    data: {
      title: "Transaction Type List",
    },
  },
  {
    path: "edit/:id",
    component: TransactionTypeEditComponent,
    data: {
      title: "Transaction Type Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TransactionTypeRoutingModule {}
