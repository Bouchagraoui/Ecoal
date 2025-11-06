import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UsersService, User } from '../services/users.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  message = '';

  constructor(private usersService: UsersService, private router: Router) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  // 🔹 Charger la liste des utilisateurs
  loadUsers(): void {
    
  }

  // 🔹 Supprimer un utilisateur
  deleteUser(user: User): void {
  
  }

  // ➕ Ajouter un utilisateur
  addUser(): void {
    this.router.navigate(['/backoffice/users/add']);
  }

  // ✏️ Modifier un utilisateur
  editUser(user: User): void {
    this.router.navigate(['/backoffice/users/edit', user.id]);
  }

  // 👁️ Voir le détail
  viewUser(user: User): void {
    this.router.navigate(['/backoffice/users/detail', user.id]);
  }

  // 🔄 Rafraîchir la liste
  refresh(): void {
    this.loadUsers();
  }

  createAccount(): void {
  this.router.navigate(['/backoffice/users/register']);
}

}
