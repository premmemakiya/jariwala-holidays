import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MealPlanCreateComponent } from "./meal-plan-create/meal-plan-create.component";
import { MealPlanListComponent } from "./meal-plan-list/meal-plan-list.component";
import { MealPlanEditComponent } from "./meal-plan-edit/meal-plan-edit.component";

const routes: Routes = [
  {
    path: "create",
    component: MealPlanCreateComponent,
    data: {
      title: "Add Meal Plan",
    },
  },
  {
    path: "list",
    component: MealPlanListComponent,
    data: {
      title: "Meal Plan List",
    },
  },
  {
    path: "edit/:id",
    component: MealPlanEditComponent,
    data: {
      title: "Meal Plan Edit",
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MealPlanRoutingModule {}
