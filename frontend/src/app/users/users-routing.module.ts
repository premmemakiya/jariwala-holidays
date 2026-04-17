import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";

import { UserCreateComponent } from "./user-create/user-create.component";
import { UserListComponent } from "./user-list/user-list.component";
import { UserEditComponent } from "./user-edit/user-edit.component";
import { ProfileComponent } from "./profile/profile.component";
import { ProfileEditComponent } from "./profile-edit/profile-edit.component";
import { ChangePasswordComponent } from "./change-password/change-password.component";
import { PermissionComponent } from "./permission/permission.component";
import { UserDetailComponent } from "./user-detail/user-detail.component";
import { ActivityLogListComponent } from "./activity-log-list/activity-log-list.component";

const routes: Routes = [
  {
    path: "list",
    component: UserListComponent,
    data: {
      title: "Users"
    }
  },
  {
    path: "create",
    component: UserCreateComponent,
    data: {
      title: "Add User"
    }
  },
  {
    path: "view/:id",
    component: UserDetailComponent,
    data: {
      title: "View User Detail"
    }
  },
  {
    path: "edit/:id",
    component: UserEditComponent,
    data: {
      title: "Edit User"
    }
  },
  {
    path: "profile",
    component: ProfileComponent,
    data: {
      title: "Profile"
    }
  },
  {
    path: "profile/edit",
    component: ProfileEditComponent,
    data: {
      title: "Edit Profile"
    }
  },
  {
    path: "change-password",
    component: ChangePasswordComponent,
    data: {
      title: "Change Password"
    }
  },
  {
    path: "permissions",
    component: PermissionComponent,
    data: {
      title: "Permissions"
    }
  },
  {
    path: "activity-logs",
    component: ActivityLogListComponent,
    data: {
      title: "Activity Logs"
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule {}
