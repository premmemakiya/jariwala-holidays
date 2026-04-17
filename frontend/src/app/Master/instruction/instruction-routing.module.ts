import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { InstructionCreateComponent } from "./instruction-create/instruction-create.component";
import { InstructionListComponent } from "./instruction-list/instruction-list.component";
import { InstructionEditComponent } from "./instruction-edit/instruction-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: InstructionCreateComponent,
    data: {
      title: "Add Instruction",
    },
  },
  {
    path: "list",
    component: InstructionListComponent,
    data: {
      title: "Instruction List",
    },
  },
  {
    path: "edit/:id",
    component: InstructionEditComponent,
    data: {
      title: "Instruction Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InstructionRoutingModule {}
