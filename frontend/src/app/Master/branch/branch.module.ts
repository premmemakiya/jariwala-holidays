import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BranchRoutingModule } from './branch-routing.module';
import { BranchCreateComponent } from './branch-create/branch-create.component';
import { BranchEditComponent } from './branch-edit/branch-edit.component';
import { BranchListComponent } from './branch-list/branch-list.component';
import { TranslateModule } from '@ngx-translate/core';
import { DataTablesModule } from 'angular-datatables';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxMaskModule } from 'ngx-mask';
import { UiSwitchModule } from 'ngx-ui-switch';
import { BranchDetailComponent } from './branch-detail/branch-detail.component';


@NgModule({
  declarations: [
    BranchCreateComponent,
    BranchEditComponent,
    BranchListComponent,
    BranchDetailComponent
  ],
  imports: [
    CommonModule,
    BranchRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule
  ]
})
export class BranchModule { }
