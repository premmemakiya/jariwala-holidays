import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { RouteProgramViewComponent } from "./route-program-view/route-program-view.component";

const routes: Routes = [
  {
    path: "view/:id",
    component: RouteProgramViewComponent,
    data: {
      title: "Routing Program",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RouteProgramRoutingModule {}
