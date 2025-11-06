import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RolesService } from '../services/roles.service';

@Component({
  selector: 'app-role-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-add.component.html',
  styleUrls: ['./role-add.component.css']
})
export class RoleAddComponent {
  name = '';
  description = '';
  message = '';
  loading = false;

  constructor(private rolesService: RolesService, private router: Router) {}

  // 🔹 Soumission du formulaire
  addRole(): void {
    
  }

  // 🔙 Retour à la liste
  cancel(): void {
    this.router.navigate(['/backoffice/security/roles']);
  }
}
