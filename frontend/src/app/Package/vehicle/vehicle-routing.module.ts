import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { VehicleCreateComponent } from "./vehicle-create/vehicle-create.component";
import { VehicleListComponent } from "./vehicle-list/vehicle-list.component";
import { VehicleEditComponent } from "./vehicle-edit/vehicle-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: VehicleCreateComponent,
    data: {
      title: "Add Vehicle",
    },
  },
  {
    path: "list",
    component: VehicleListComponent,
    data: {
      title: "Vehicle List",
    },
  },
  {
    path: "edit/:id",
    component: VehicleEditComponent,
    data: {
      title: "Vehicle Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VehicleRoutingModule {}
