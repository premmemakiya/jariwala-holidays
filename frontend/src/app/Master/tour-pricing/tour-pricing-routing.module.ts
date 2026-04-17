import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { TourPricingCreateComponent } from "./tour-pricing-create/tour-pricing-create.component";
import { TourPricingListComponent } from "./tour-pricing-list/tour-pricing-list.component";
import { TourPricingEditComponent } from "./tour-pricing-edit/tour-pricing-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: TourPricingCreateComponent,
    data: {
      title: "Add Tour Pricing",
    },
  },
  {
    path: "list",
    component: TourPricingListComponent,
    data: {
      title: "Tour Pricing List",
    },
  },
  {
    path: "edit/:id",
    component: TourPricingEditComponent,
    data: {
      title: "Tour Pricing Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourPricingRoutingModule {}
