import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DestinationTypeCreateComponent } from "./destination-type-create/destination-type-create.component";
import { DestinationTypeListComponent } from "./destination-type-list/destination-type-list.component";
import { DestinationTypeEditComponent } from "./destination-type-edit/destination-type-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: DestinationTypeCreateComponent,
    data: {
      title: "Add Destination Type",
    },
  },
  {
    path: "list",
    component: DestinationTypeListComponent,
    data: {
      title: "Destination Type List",
    },
  },
  {
    path: "edit/:id",
    component: DestinationTypeEditComponent,
    data: {
      title: "Destination Type Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DestinationTypeRoutingModule {}
