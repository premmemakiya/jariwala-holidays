import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PackageBookingCreateComponent } from "./package-booking-create/package-booking-create.component";
import { PackageBookingEditComponent } from "./package-booking-edit/package-booking-edit.component";
import { PackageBookingDetailComponent } from "./package-booking-detail/package-booking-detail.component";

const routes: Routes = [
  {
    path: "create",
    component: PackageBookingCreateComponent,
    data: {
      title: "Package Booking",
    },
  },
  {
    path: "edit/:id",
    component: PackageBookingEditComponent,
    data: {
      title: "Package Booking Edit",
    },
  },
  {
    path: "view/:id",
    component: PackageBookingDetailComponent,
    data: {
      title: "View Package Booking Detail",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PackageBookingRoutingModule {}
