import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RolePermission {
  id: string;
  roleId: string;
  roleName: string;
  moduleId: string;
  moduleCode: string;
  moduleName: string;
  permissions: string;
}

export interface RolePermissionMatrixRow {
  moduleId: string;
  moduleCode: string;
  moduleName: string;
  haveView: boolean;
  haveAdd: boolean;
  haveEdit: boolean;
  haveDelete: boolean;
}

export interface RolePermissionMatrix {
  roleId: string;
  roleName: string;
  rows: RolePermissionMatrixRow[];
}

@Injectable({
  providedIn: 'root'
})
export class RolePermissionsService {
  
}
