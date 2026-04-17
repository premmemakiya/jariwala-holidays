import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { CreateTermsComponent } from "./create-terms/create-terms.component";
import { TermsEditComponent } from "./terms-edit/terms-edit.component";
import { TermsListComponent } from "./terms-list/terms-list.component";
import { RouterModule, Routes } from "@angular/router";
import { TermsViewComponent } from "./terms-view/terms-view.component";

const routes: Routes = [
  {
    path: "create",
    component: CreateTermsComponent,
    data: {
      title: "Add Terms and Condition",
    },
  },
  {
    path: "list",
    component: TermsListComponent,
    data: {
      title: "Terms and Condition list",
    },
  },
  {
    path: "view/:id",
    component: TermsViewComponent,
    data: {
      title: "Terms and Condition List",
    },
  },
  {
    path: "edit/:id",
    component: TermsEditComponent,
    data: {
      title: "Terms and Condition Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TermsConditionsRoutingModule {}
