import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { RolesService, Role } from '../services/roles.service';
import { UsersService, User } from '../../../users/services/users.service';

@Component({
  selector: 'app-role-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-detail.component.html',
  styleUrls: ['./role-detail.component.css']
})
export class RoleDetailComponent implements OnInit {
  roleId!: string;
  role?: Role;
  users: User[] = [];
  roleUsers: User[] = [];

  loading = true;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rolesService: RolesService,
    private usersService: UsersService
  ) {}

  ngOnInit(): void {
    this.roleId = this.route.snapshot.params['id'];
    this.loadRole();
  }

  // 🔹 Charger les infos du rôle
  private loadRole(): void {
    
  }

  // 🔹 Charger les utilisateurs liés à ce rôle
  private loadUsers(): void {
    
  }

  // 🔙 Retour à la liste
  goBack(): void {
    this.router.navigate(['/backoffice/security/roles']);
  }

  // ✏️ Modifier
  editRole(): void {
    this.router.navigate(['/backoffice/security/roles/edit', this.roleId]);
  }
}
