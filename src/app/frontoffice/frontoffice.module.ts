import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FrontofficeRoutingModule } from './frontoffice-routing.module';
import { MenuClientComponent } from './dashboard-client/menu-client/menu-client.component';
import { UserListComponent } from './users/user-list/user-list.component';


@NgModule({
  declarations: [
    MenuClientComponent,
    UserListComponent
  ],
  imports: [
    CommonModule,
    FrontofficeRoutingModule
  ]
})
export class FrontofficeModule { }
