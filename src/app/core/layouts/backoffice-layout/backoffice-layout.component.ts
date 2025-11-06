import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-backoffice-layout',
  standalone: true, // ✅ important
  imports: [CommonModule, RouterModule], // ✅ clé : ajoute RouterModule ici
  templateUrl: './backoffice-layout.component.html',
  styleUrls: ['./backoffice-layout.component.css']
})
export class BackofficeLayoutComponent {
  showSecurity = false;
  showSettings = false;
  user: any = { username: 'Anis Bouc' };

  constructor(private router: Router) {}

  toggleSecurity() {
    this.showSecurity = !this.showSecurity;
  }

  toggleSettings() {
    this.showSettings = !this.showSettings;
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
