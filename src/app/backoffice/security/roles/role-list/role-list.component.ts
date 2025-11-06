import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { RolesService, Role } from '../services/roles.service';
import { UsersService, User } from '../../../users/services/users.service';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.css']
})
export class RoleListComponent implements OnInit {
  roles: Role[] = [];
  users: User[] = [];
  roleUsers: Record<string, User[]> = {}; // ✅ Dictionnaire rôle → utilisateurs

  loading = true;
  message = '';

  constructor(
    private rolesService: RolesService,
    private usersService: UsersService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  // 🔹 Charger les rôles et utilisateurs
  private loadData(): void {
    
  }

  private loadUsers(): void {
    
  
  }

  // 🔄 Rafraîchir
  refresh(): void {
    this.loadData();
  }

  // ➕ Ajouter un rôle
  goToAdd(): void {
    this.router.navigate(['/backoffice/security/roles/add']);
  }

  // 🔍 Voir détails
  viewRole(id: string): void {
    this.router.navigate(['/backoffice/security/roles/detail', id]);
  }

  // ✏️ Modifier un rôle
  editRole(id: string): void {
    this.router.navigate(['/backoffice/security/roles/edit', id]);
  }

  // 🗑️ Supprimer un rôle
  deleteRole(id: string): void {
    
  }

  // 👥 Voir les utilisateurs du rôle
  viewUsers(roleId: string): void {
    this.router.navigate(['/backoffice/security/rolesUsers'], { queryParams: { roleId } });
  }
}
