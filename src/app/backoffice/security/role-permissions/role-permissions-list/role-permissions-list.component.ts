import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RolePermissionsService, RolePermissionMatrix } from '../services/role-permissions';
import { RolesService, Role } from '../../roles/services/roles.service';

@Component({
  selector: 'app-role-permissions-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-permissions-list.component.html',
  styleUrls: ['./role-permissions-list.component.css']
})
export class RolePermissionsListComponent implements OnInit {
  roles: Role[] = [];
  selectedRoleId: string = '';
  matrix: RolePermissionMatrix | null = null;

  loading = false;
  message = '';

  constructor(
    private readonly rolePermissionsService: RolePermissionsService,
    private readonly rolesService: RolesService
  ) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  /** Charger la liste des rôles */
  private loadRoles(): void {
    
  }

  /** Lorsqu’on sélectionne un rôle → charger sa matrice */
  onRoleChange(): void {
    
  }

  /** Sauvegarder les modifications de la matrice */
  save(): void {
  
  }
//Si state est true → toutes les cases sont cochées.
  toggleAll(state: boolean): void {
  if (!this.matrix || !this.matrix.rows) return;

  this.matrix.rows.forEach(row => {
    row.haveView = state;
    row.haveAdd = state;
    row.haveEdit = state;
    row.haveDelete = state;
  });
}

}
