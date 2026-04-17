import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CityCreateComponent } from "./city-create/city-create.component";
import { CityEditComponent } from "./city-edit/city-edit.component";
import { CityListComponent } from "./city-list/city-list.component";
import { CityViewComponent } from "./city-view/city-view.component";
const routes: Routes = [
  {
    path: "create",
    component: CityCreateComponent,
    data: {
      title: "Add City",
    },
  },
  {
    path: "list",
    component: CityListComponent,
    data: {
      title: "City List",
    },
  },
  {
    path: "edit/:id",
    component: CityEditComponent,
    data: {
      title: "City Edit",
    },
  },
  {
    path: "view/:id",
    component: CityViewComponent,
    data: {
      title: "City Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CityRoutingModule {}
