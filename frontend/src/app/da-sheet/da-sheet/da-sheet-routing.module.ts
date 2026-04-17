import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { DaSheetCreateComponent } from "./da-sheet-create/da-sheet-create.component";

const routes: Routes = [
  {
    path: "create",
    component: DaSheetCreateComponent,
    data: {
      title: "DA Sheet",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DASheetRoutingModule {}
