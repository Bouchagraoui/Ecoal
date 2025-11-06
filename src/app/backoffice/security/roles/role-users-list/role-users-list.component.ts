import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UsersService, User } from '../../../users/services/users.service';
import { RolesService, Role } from '../services/roles.service';

@Component({
  selector: 'app-role-users-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './role-users-list.component.html',
  styleUrls: ['./role-users-list.component.css']
})
export class RoleUsersListComponent implements OnInit {
  roleId!: string;
  role?: Role;
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = true;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usersService: UsersService,
    private rolesService: RolesService
  ) {}

  ngOnInit(): void {
    // Récupérer le rôle depuis l'URL
    this.route.queryParams.subscribe(params => {
      this.roleId = params['roleId'];
      if (this.roleId) {
        this.loadRoleDetails();
        this.loadUsers();
      } else {
        this.message = '⚠️ Aucun rôle sélectionné.';
        this.loading = false;
      }
    });
  }

  // 🔹 Charger les infos du rôle
  private loadRoleDetails(): void {
  
  }

  // 🔹 Charger les utilisateurs associés
  private loadUsers(): void {
   
  }

  // 🔙 Retour à la liste des rôles
  goBack(): void {
    this.router.navigate(['/backoffice/security/roles']);
  }
}
