import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface LoginRequest {
  identifier: string;
  password: string;
}

class AuthService {
  login(credentials: LoginRequest) {
    return {
      subscribe: (handlers: { next: Function; error: Function }) => {
        if (credentials.identifier === 'admin' && credentials.password === 'admin') {
          handlers.next('Connexion réussie');
        } else {
          handlers.error('Identifiants invalides');
        }
      }
    };
  }
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  credentials: LoginRequest = { identifier: '', password: '' };
  error: string | null = null;

  private authService = new AuthService();

  onSubmit() {
    this.authService.login(this.credentials).subscribe({
      next: () => {
        console.log('✅ Connexion réussie');
        this.error = null;
      },
      error: () => {
        this.error = 'Identifiants invalides';
      },
    });
  }
}
