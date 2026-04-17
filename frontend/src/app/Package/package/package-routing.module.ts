import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { PackageCreateComponent } from "./package-create/package-create.component";
import { PackageListComponent } from "./package-list/package-list.component";
import { PackageEditComponent } from "./package-edit/package-edit.component";
import { PackageDetailComponent } from "./package-detail/package-detail.component";
import { ImageComponent } from "./image/image.component";
import { PackageIternaryComponent } from "./package-iternary/package-iternary.component";
import { PackageRatesComponent } from "./package-rates/package-rates.component";
import { PassengerListComponent } from "./passenger-list/passenger-list.component";
import { PackageReportComponent } from "./package-report/package-report.component";
import { ReceiptComponent } from "./receipt/receipt.component";

const routes: Routes = [
  {
    path: "create",
    component: PackageCreateComponent,
    data: {
      title: "Add Package",
    },
  },
  {
    path: "list",
    component: PackageListComponent,
    data: {
      title: "Package List",
    },
  },
  {
    path: "edit/:id",
    component: PackageEditComponent,
    data: {
      title: "Package Edit",
    },
  },
  {
    path: "view/:id",
    component: PackageDetailComponent,
    data: {
      title: "View Package Detail",
    },
  },
  {
    path: "image/:id",
    component: ImageComponent,
    data: {
      title: "Add Package Image",
    },
  },
  {
    path: "itinerary/:id",
    component: PackageIternaryComponent,
    data: {
      title: "Package Itinerary",
    },
  },
  {
    path: "rates/:id",
    component: PackageRatesComponent,
    data: {
      title: "Package Rates",
    },
  },
  {
    path: "passenger/:id",
    component: PassengerListComponent,
    data: {
      title: "Passenger List",
    },
  },
  {
    path: "report",
    component: PackageReportComponent,
    data: {
      title: "Package Report",
    },
  },
  {
    path: "receipt/:id",
    component: ReceiptComponent,
    data: {
      title: "Package Book Receipt",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PackageRoutingModule {}
