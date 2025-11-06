import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { RouterModule } from '@angular/router'; // ✅ AJOUT ICI
import { RolePermissionsService } from '../services/role-permissions';

@Component({
  selector: 'app-role-permissions-detail',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ AJOUTÉ ICI
  templateUrl: './role-permissions-detail.component.html',
  styleUrls: ['./role-permissions-detail.component.css']
})
export class RolePermissionsDetailComponent implements OnInit {
  id!: string;
  permission: any;
  loading = true;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rolePermissionsService: RolePermissionsService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id'];
    this.loadPermission();
  }

  loadPermission(): void {
    
  }

  goBack(): void {
    this.router.navigate(['/backoffice/security/role-permissions']);
  }
}
