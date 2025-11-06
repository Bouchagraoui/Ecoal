import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BackofficeRoutingModule } from './backoffice-routing.module';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
   
  ],
  imports: [
    CommonModule,        // ✅ pour |date et les directives ngIf/ngFor
    FormsModule,         // ✅ pour [(ngModel)] et ngForm
    HttpClientModule,    // ✅ pour tes appels API
    RouterModule,
    BackofficeRoutingModule
  ]
})
export class BackofficeModule { }
