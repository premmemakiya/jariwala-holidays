import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TourRouteCreateComponent } from "./tour-route-create/tour-route-create.component";

const routes: Routes = [
  {
    path: "create/:id",
    component: TourRouteCreateComponent,
    data: {
      title: "Add Tour-route",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourRouteRoutingModule {}
