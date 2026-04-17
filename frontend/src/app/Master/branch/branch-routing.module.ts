import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BranchCreateComponent } from './branch-create/branch-create.component';
import { BranchEditComponent } from './branch-edit/branch-edit.component';
import { BranchListComponent } from './branch-list/branch-list.component';
import { BranchDetailComponent } from './branch-detail/branch-detail.component';
const routes: Routes = [

  {
		path: 'create',
		component: BranchCreateComponent,
		data: {
		  title: 'Add Branch'
		}
	},
	{
		path: 'list',
		component: BranchListComponent,
		data: {
		  title: 'Branch List'
		}
	},
	{
		path: 'edit/:id',
		component: BranchEditComponent,
		data: {
		  title: 'Branch Edit'
		}
	},
	{
		path: 'view/:id',
		component: BranchDetailComponent,
		data: {
		  title: 'view Branch Detail'
		}
	}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BranchRoutingModule { }
