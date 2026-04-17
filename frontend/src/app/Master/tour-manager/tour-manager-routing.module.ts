import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TourManagerCreateComponent } from "./tour-manager-create/tour-manager-create.component";
import { TourManagerListComponent } from "./tour-manager-list/tour-manager-list.component";
import { TourManagerEditComponent } from "./tour-manager-edit/tour-manager-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: TourManagerCreateComponent,
    data: {
      title: "Add Tour Manager",
    },
  },
  {
    path: "list",
    component: TourManagerListComponent,
    data: {
      title: "Tour Manager List",
    },
  },
  {
    path: "edit/:id",
    component: TourManagerEditComponent,
    data: {
      title: "Tour Manager Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourManagerRoutingModule {}
