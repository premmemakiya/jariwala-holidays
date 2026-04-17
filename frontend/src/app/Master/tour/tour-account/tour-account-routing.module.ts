import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TourAccountCreateComponent } from "./tour-account-create/tour-account-create.component";

const routes: Routes = [
  {
    path: "create/:id",
    component: TourAccountCreateComponent,
    data: {
      title: "Add Tour-Account",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourAccountRoutingModule {}
