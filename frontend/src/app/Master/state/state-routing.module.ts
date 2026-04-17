import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { StateCreateComponent } from "./state-create/state-create.component";
import { StateListComponent } from "./state-list/state-list.component";
import { StateEditComponent } from "./state-edit/state-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: StateCreateComponent,
    data: {
      title: "Add State",
    },
  },
  {
    path: "list",
    component: StateListComponent,
    data: {
      title: "State List",
    },
  },
  {
    path: "edit/:id",
    component: StateEditComponent,
    data: {
      title: "State Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StateRoutingModule {}
