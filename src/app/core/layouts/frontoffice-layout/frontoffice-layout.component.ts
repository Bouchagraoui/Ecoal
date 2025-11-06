import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../../auth/services/auth.service'; 

@Component({
  selector: 'app-frontoffice-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './frontoffice-layout.component.html',
  styleUrls: ['./frontoffice-layout.component.css']
})
export class FrontofficeLayoutComponent {
  user: any = null;

  constructor(private authService: AuthService) {}

 /* logout(): void {
    this.authService.logout().subscribe({
      next: () => console.log('Déconnecté depuis FrontOffice'),
      error: (err) => console.error('Erreur de déconnexion', err)
    });
  }*/



}
