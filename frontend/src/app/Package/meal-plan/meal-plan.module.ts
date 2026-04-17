import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MealPlanRoutingModule } from "./meal-plan-routing.module";
import { MealPlanCreateComponent } from "./meal-plan-create/meal-plan-create.component";
import { MealPlanListComponent } from "./meal-plan-list/meal-plan-list.component";
import { MealPlanEditComponent } from "./meal-plan-edit/meal-plan-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";

@NgModule({
  declarations: [
    MealPlanCreateComponent,
    MealPlanListComponent,
    MealPlanEditComponent,
  ],
  imports: [
    CommonModule,
    MealPlanRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
})
export class MealPlanModule {}
