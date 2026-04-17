import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { HotelCreateComponent } from "./hotel-create/hotel-create.component";
import { HotelListComponent } from "./hotel-list/hotel-list.component";
import { HotelEditComponent } from "./hotel-edit/hotel-edit.component";
import { HotelDetailComponent } from "./hotel-detail/hotel-detail.component";

const routes: Routes = [
  {
    path: "create",
    component: HotelCreateComponent,
    data: {
      title: "Add Hotel",
    },
  },
  {
    path: "list",
    component: HotelListComponent,
    data: {
      title: "Hotel List",
    },
  },
  {
    path: "edit/:id",
    component: HotelEditComponent,
    data: {
      title: "Hotel Edit",
    },
  },
  {
    path: "view/:id",
    component: HotelDetailComponent,
    data: {
      title: "view Hotel Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HotelRoutingModule {}
