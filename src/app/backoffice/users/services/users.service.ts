import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// ✅ Modèle User
export interface User {
  id: string;
  username: string;
  staffFullName?: string; // ✅ ajouté
  email: string;
  emailConfirmed: boolean;
  status: string;
  roleId: string;
  roleName: string;
  staffId: string;
}


@Injectable({
  providedIn: 'root'
})
export class UsersService {
  
}
