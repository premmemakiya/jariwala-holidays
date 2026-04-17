import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TMReportComponent } from "./tm-report/tm-report.component";

const routes: Routes = [
  {
    path: "tm-report",
    component: TMReportComponent,
    data: {
      title: "TM Report",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TmReportRoutingModule {}
