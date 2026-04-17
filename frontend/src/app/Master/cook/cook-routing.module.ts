import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CookCreateComponent } from "./cook-create/cook-create.component";
import { CookListComponent } from "./cook-list/cook-list.component";
import { CookEditComponent } from "./cook-edit/cook-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: CookCreateComponent,
    data: {
      title: "Add Cook",
    },
  },
  {
    path: "list",
    component: CookListComponent,
    data: {
      title: "Cook List",
    },
  },
  {
    path: "edit/:id",
    component: CookEditComponent,
    data: {
      title: "Cook Edit",
    },
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CookRoutingModule {}
