import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';

// 🔹 Modèle Role
export interface Role {
  id: string;
  name: string;
  description?: string;
  userIds?: string[];
}

// 🔹 Interface de réponse standard (Swagger)
interface RolesResponse {
  roles: Role[];
}
interface RoleResponse {
  role: Role;
}
interface CreateRoleResponse {
  roleId: string;
}

@Injectable({
  providedIn: 'root'
})
export class RolesService {

}
