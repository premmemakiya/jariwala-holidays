import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ClientsListComponent } from "./clients-list/clients-list.component";
import { ClientsViewComponent } from "./clients-view/clients-view.component";
const routes: Routes = [
  {
    path: "list",
    component: ClientsListComponent,
    data: {
      title: "Clients List",
    },
  },
  {
    path: "view/:id",
    component: ClientsViewComponent,
    data: {
      title: "view Client",
    },
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ClientsRoutingModule {}
