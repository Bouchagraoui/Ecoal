import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RolePermissionsService } from '../services/role-permissions';
import { RolesService, Role } from '../../roles/services/roles.service';

@Component({
  selector: 'app-role-permissions-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-permissions-add.component.html',
  styleUrls: ['./role-permissions-add.component.css']
})
export class RolePermissionsAddComponent {
  roles: Role[] = [];
modules: any[] = [];

  formData = {
    roleId: '',
    moduleId: '',
    permissions: 'None'
  };

  message = '';

  constructor(
    private rolePermissionsService: RolePermissionsService,
    private rolesService: RolesService,
    public router: Router // ✅ correction ici
  ) {}

  ngOnInit(): void {
    this.loadRoles();
    this.loadModules();
  }

  loadRoles(): void {
    
  }



  onSubmit(): void {
    
  }

  goBack(): void {
  this.router.navigate(['/backoffice/security/role-permissions']);
}

loadModules(): void {
  
}

}
