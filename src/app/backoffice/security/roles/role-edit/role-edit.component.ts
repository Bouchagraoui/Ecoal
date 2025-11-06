import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RolesService, Role } from '../services/roles.service';

@Component({
  selector: 'app-role-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-edit.component.html',
  styleUrls: ['./role-edit.component.css']
})
export class RoleEditComponent implements OnInit {
  roleId!: string;
  name = '';
  description = '';
  message = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rolesService: RolesService
  ) {}

  ngOnInit(): void {
    this.roleId = this.route.snapshot.params['id'];
    this.loadRole();
  }

  // 🔹 Charger les données du rôle
  private loadRole(): void {
   
  }

  // 💾 Mettre à jour le rôle
  updateRole(): void {
    if (!this.name.trim()) {
      this.message = '⚠️ Le nom du rôle est obligatoire.';
      return;
    }

    this.loading = true;
    const body = {
      id: this.roleId,
      name: this.name,
      description: this.description
    };

    
  }

  // 🔙 Retour
  cancel(): void {
    this.router.navigate(['/backoffice/security/roles']);
  }
}
