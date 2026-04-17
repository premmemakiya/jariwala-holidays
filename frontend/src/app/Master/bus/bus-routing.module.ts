import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BusCreateComponent } from "./bus-create/bus-create.component";
import { BusListComponent } from "./bus-list/bus-list.component";
import { BusEditComponent } from "./bus-edit/bus-edit.component";
import { BusDetailComponent } from "./bus-detail/bus-detail.component";

const routes: Routes = [
  {
    path: "create",
    component: BusCreateComponent,
    data: {
      title: "Add Bus",
    },
  },
  {
    path: "list",
    component: BusListComponent,
    data: {
      title: "Bus List",
    },
  },
  {
    path: "edit/:id",
    component: BusEditComponent,
    data: {
      title: "Bus Edit",
    },
  },
  {
    path: "view/:id",
    component: BusDetailComponent,
    data: {
      title: "view Bus Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BusRoutingModule {}
