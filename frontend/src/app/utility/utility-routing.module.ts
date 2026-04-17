import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { UtilityComponent } from "./utility/utility.component";

const routes: Routes = [
  {
    path: "utility",
    component: UtilityComponent,
    data: {
      title: "Utility",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UtilityRoutingModule {}
