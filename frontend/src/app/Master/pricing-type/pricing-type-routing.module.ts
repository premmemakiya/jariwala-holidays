import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PricingTypeCreateComponent } from "./pricing-type-create/pricing-type-create.component";
import { PricingTypeListComponent } from "./pricing-type-list/pricing-type-list.component";
import { PricingTypeEditComponent } from "./pricing-type-edit/pricing-type-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: PricingTypeCreateComponent,
    data: {
      title: "Add Pricing Type",
    },
  },
  {
    path: "list",
    component: PricingTypeListComponent,
    data: {
      title: "Pricing Type List",
    },
  },
  {
    path: "edit/:id",
    component: PricingTypeEditComponent,
    data: {
      title: "Pricing Type Edit",
    },
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PricingTypeRoutingModule {}
