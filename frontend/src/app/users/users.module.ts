import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms'
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { MatchHeightModule } from "../shared/directives/match-height.directive";
import { NgxMaskModule } from 'ngx-mask';
import { UiSwitchModule } from 'ngx-ui-switch';
import { NgSelectModule } from '@ng-select/ng-select';
import { DataTablesModule } from 'angular-datatables';
import { TranslateModule } from '@ngx-translate/core';

import { UserRoutingModule } from "./users-routing.module";

import { UserCreateComponent } from './user-create/user-create.component';
import { UserListComponent } from './user-list/user-list.component';
import { UserEditComponent } from './user-edit/user-edit.component';
import { ProfileComponent } from './profile/profile.component';
import { ProfileEditComponent } from './profile-edit/profile-edit.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { PermissionComponent } from './permission/permission.component';
import { UserDetailComponent } from './user-detail/user-detail.component';
import { ActivityLogListComponent } from './activity-log-list/activity-log-list.component';

@NgModule({
	declarations: [
		UserCreateComponent,
		UserListComponent,
		UserEditComponent,
		ProfileComponent,
		ProfileEditComponent,
		ChangePasswordComponent,
		PermissionComponent,
		UserDetailComponent,
  ActivityLogListComponent
	],
	imports: [
		CommonModule,
		UserRoutingModule,
		NgbModule,
        MatchHeightModule,
        FormsModule,
        ReactiveFormsModule,
        NgxMaskModule.forRoot({}),
        UiSwitchModule,
        NgSelectModule,
        DataTablesModule,
        TranslateModule,
	],
	exports: [
        TranslateModule,
    ]
})
export class UsersModule {}