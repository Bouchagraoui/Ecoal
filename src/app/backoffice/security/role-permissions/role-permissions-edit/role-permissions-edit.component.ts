import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RolePermissionsService } from '../services/role-permissions';
import { RolesService, Role } from '../../roles/services/roles.service';

@Component({
  selector: 'app-role-permissions-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-permissions-edit.component.html',
  styleUrls: ['./role-permissions-edit.component.css']
})
export class RolePermissionsEditComponent implements OnInit {
  id!: string;
  roles: Role[] = [];
  message = '';
modules: any[] = [];

  formData = {
    roleId: '',
    moduleId: '',
    permissions: 'None'
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rolePermissionsService: RolePermissionsService,
    private rolesService: RolesService,
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.loadRoles();
    this.loadModules();
    this.loadPermission();
  }

  loadRoles(): void {
   
  }

  loadModules(): void {
    
  }

  loadPermission(): void {
  
  }

  onSubmit(): void {
  const payload = {
    rolePermissionId: this.id,       // ✅ requis par l’API
    permissions: this.formData.permissions // ✅ seule valeur modifiable
  };
}


  goBack(): void {
    this.router.navigate(['/backoffice/security/role-permissions']);
  }
}
