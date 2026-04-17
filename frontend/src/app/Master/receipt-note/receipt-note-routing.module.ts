import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CreateComponent } from "./create/create.component";

const routes: Routes = [
  {
    path: "",
    children: [
      {
        path: "create",
        component: CreateComponent,
        data: {
          title: "Create Receipt Note"
        }
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReceiptNoteRoutingModule {}
