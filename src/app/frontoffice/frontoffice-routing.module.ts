import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
//import { authGuard } from '../auth/guards/auth.guard'; // ✅ version fonctionnelle
import { MenuClientComponent } from './dashboard-client/menu-client/menu-client.component';
import { UserListComponent } from './users/user-list/user-list.component';
import { FrontofficeLayoutComponent } from '../core/layouts/frontoffice-layout/frontoffice-layout.component';

const routes: Routes = [
  {
    path: '',
    component: FrontofficeLayoutComponent, // ✅ layout parent
//  canActivate: [authGuard],   // ✅ fonction guard
    children: [
      { path: 'dashboard-client', component: MenuClientComponent },
      { path: 'users', component: UserListComponent },
      { path: '', redirectTo: 'dashboard-client', pathMatch: 'full' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FrontofficeRoutingModule {}
