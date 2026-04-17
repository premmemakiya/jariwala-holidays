import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule ,ReactiveFormsModule} from '@angular/forms';
import { NgxMaskModule } from 'ngx-mask';
import { UiSwitchModule } from 'ngx-ui-switch';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables';
import { TourTypeRoutingModule } from './tour-type-routing.module';
import { TourTypeCreateComponent } from './tour-type-create/tour-type-create.component';
import { TourTypeEditComponent } from './tour-type-edit/tour-type-edit.component';
import { TourTypeListComponent } from './tour-type-list/tour-type-list.component';
import { BrowserModule } from '@angular/platform-browser';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrModule } from "ngx-toastr";


@NgModule({
  declarations: [
    TourTypeCreateComponent,
    TourTypeEditComponent,
    TourTypeListComponent
  ],
  imports: [
    FormsModule,
    CommonModule,
    TourTypeRoutingModule, 
    ReactiveFormsModule,
    NgxMaskModule.forRoot({}),
    UiSwitchModule,
    NgSelectModule,
    DataTablesModule,
    TranslateModule, 
    NgbModule,
    BrowserModule,
    ToastrModule
  ]
})
export class TourTypeModule { }
