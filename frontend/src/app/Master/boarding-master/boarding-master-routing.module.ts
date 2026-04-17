import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { BoardingMasterCreateComponent } from "./boarding-master-create/boarding-master-create.component";
import { BoardingMasterListComponent } from "./boarding-master-list/boarding-master-list.component";
import { BoardingMasterEditComponent } from "./boarding-master-edit/boarding-master-edit.component";
import { BoardingMasterDetailComponent } from "./boarding-master-detail/boarding-master-detail.component";

const routes: Routes = [
  {
    path: "create",
    component: BoardingMasterCreateComponent,
    data: {
      title: "Add Boarding Master",
    },
  },
  {
    path: "list",
    component: BoardingMasterListComponent,
    data: {
      title: "Boarding Master List",
    },
  },
  {
    path: "edit/:id",
    component: BoardingMasterEditComponent,
    data: {
      title: "Boarding Master Edit",
    },
  },
  {
    path: "view/:id",
    component: BoardingMasterDetailComponent,
    data: {
      title: "view Boarding Master Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BoardingMasterRoutingModule {}
