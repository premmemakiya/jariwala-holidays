import { NgModule } from '@angular/core';
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { TranslateModule } from '@ngx-translate/core';
import { ChartistModule } from 'ng-chartist';
import { ChartsModule } from 'ng2-charts';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { NgApexchartsModule } from "ng-apexcharts";
import { Daterangepicker } from 'ng2-daterangepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

import { DashboardRoutingModule } from "./dashboard-routing.module";

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatchHeightModule } from "../shared/directives/match-height.directive";

import { Dashboard1Component } from "./dashboard1/dashboard1.component";


@NgModule({
    imports: [
        CommonModule,
        DashboardRoutingModule,
        NgbModule,
        MatchHeightModule,
        TranslateModule,
        ChartistModule,
        ChartsModule,
        NgxChartsModule,
        NgApexchartsModule,
        Daterangepicker,
        NgSelectModule,
        DataTablesModule,
        NgxDatatableModule,
        FormsModule,
        ReactiveFormsModule,
    ],
    exports: [
        TranslateModule,
    ],
    declarations: [
        Dashboard1Component
    ],
    providers: [],
})
export class DashboardModule { }
