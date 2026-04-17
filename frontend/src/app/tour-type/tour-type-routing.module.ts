import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TourTypeCreateComponent } from './tour-type-create/tour-type-create.component';
import { TourTypeEditComponent } from './tour-type-edit/tour-type-edit.component';
import { TourTypeListComponent } from './tour-type-list/tour-type-list.component';
const routes: Routes = [
	{
		path: 'create',
		component: TourTypeCreateComponent,
		data: {
		  title: 'Add Tour Type'
		}
	},
	{
		path: 'list',
		component: TourTypeListComponent,
		data: {
		  title: 'Tour Type List'
		}
	},
	{
		path: 'edit/:id',
		component: TourTypeEditComponent,
		data: {
		  title: 'Tour Type Edit'
		}
	},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TourTypeRoutingModule { }
