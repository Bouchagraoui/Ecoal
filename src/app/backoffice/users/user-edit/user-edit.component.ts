import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService, User } from '../services/users.service';
import { RolesService, Role } from '../../security/roles/services/roles.service';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {
  id!: string;
  user: User | null = null;
  loading = false;
  message = '';

  // 🔹 Listes dynamiques
  statuses = ['Active', 'Inactive'];
  roles: Role[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private usersService: UsersService,
    private rolesService: RolesService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.loadUser();
    this.loadRoles(); // ✅ Charger les rôles depuis le backend
  }

  // 🔹 Charger les données utilisateur
  loadUser(): void {
    
  }

  // 🔹 Charger les rôles depuis l’API
  loadRoles(): void {
   
  }

  // 🔹 Mettre à jour l'utilisateur
  update(): void {
    
  }

  // 🔹 Retour à la liste
  goBack(): void {
    this.router.navigate(['/backoffice/users']);
  }
}
