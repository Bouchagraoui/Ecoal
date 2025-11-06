import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { authGuard } from '../auth/guards/auth.guard';
import { BackofficeLayoutComponent } from '../core/layouts/backoffice-layout/backoffice-layout.component';

// Dashboard
import { MenuComponent } from './dashboard/menu/menu.component';

// Users
import { UserListComponent } from './users/user-list/user-list.component';
import { UserAddComponent } from './users/user-add/user-add.component';
import { UserEditComponent } from './users/user-edit/user-edit.component';
import { UserDetailComponent } from './users/user-detail/user-detail.component';

// Sécurité
import { RoleListComponent } from './security/roles/role-list/role-list.component';

import { AnalyticsComponent } from './analytics/analytics.component';

import { RoleAddComponent } from './security/roles/role-add/role-add.component';
import { RoleEditComponent } from './security/roles/role-edit/role-edit.component';
import { RoleDetailComponent } from './security/roles/role-detail/role-detail.component';

import { RoleUsersListComponent } from './security/roles/role-users-list/role-users-list.component';
import { RolePermissionsListComponent } from './security/role-permissions/role-permissions-list/role-permissions-list.component';
import { RolePermissionsAddComponent } from './security/role-permissions/role-permissions-add/role-permissions-add.component';
import { RolePermissionsEditComponent } from './security/role-permissions/role-permissions-edit/role-permissions-edit.component';
import { RolePermissionsDetailComponent } from './security/role-permissions/role-permissions-detail/role-permissions-detail.component';
import { ProfileComponent } from './settings/profile/profile.component';
import { ChangePasswordComponent } from './settings/change-password/change-password.component';


const routes: Routes = [
  {
    path: '',
    component: BackofficeLayoutComponent, // ✅ layout parent
//    canActivate: [authGuard],  // ✅ fonction guard
    children: [
      // --- Dashboard ---
      { path: 'dashboard', component: MenuComponent },


      // --- Users ---
      { path: 'users', component: UserListComponent },
      { path: 'users/add', component: UserAddComponent },
      { path: 'users/edit/:id', component: UserEditComponent },
      { path: 'users/detail/:id', component: UserDetailComponent },

      // --- Sécurité ---
        // 🎭 Roles
        { path: 'security/roles', component: RoleListComponent },
        { path: 'security/rolesUsers', component: RoleUsersListComponent },
        { path: 'security/roles/add', component: RoleAddComponent },
        { path: 'security/roles/edit/:id', component: RoleEditComponent },
        { path: 'security/roles/detail/:id', component: RoleDetailComponent },

        //🧩 ⚖️RolePermission
        { path: 'security/role-permissions', component: RolePermissionsListComponent },
        { path: 'security/role-permissions/add', component: RolePermissionsAddComponent },
        { path: 'security/role-permissions/edit/:id', component: RolePermissionsEditComponent },
        { path: 'security/role-permissions/detail/:id', component: RolePermissionsDetailComponent },

      
      //Paramètres
        { path: 'settings/profile', component: ProfileComponent },
        { path: 'settings/change-password', component: ChangePasswordComponent },



      // --- Pages transverses ---
      { path: 'analytics', component: AnalyticsComponent },

      // --- Redirection par défaut ---
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BackofficeRoutingModule {}
