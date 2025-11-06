import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  // Page d'accueil
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },

  // --- BACK OFFICE DIRECT ---
  {
    path: 'backoffice',
    loadChildren: () =>
      import('./backoffice/backoffice-routing.module').then(
        (m) => m.BackofficeRoutingModule
      ),
  },

  // --- FRONT OFFICE (si tu veux la garder) ---
  {
    path: 'frontoffice',
    loadChildren: () =>
      import('./frontoffice/frontoffice-routing.module').then(
        (m) => m.FrontofficeRoutingModule
      ),
  },

  // Route par défaut
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
