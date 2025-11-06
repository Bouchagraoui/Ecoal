import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersService, User } from '../services/users.service';
import { RolesService, Role } from '../../security/roles/services/roles.service';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.css']
})
export class UserAddComponent implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
 /* user: Partial<User> = {
    username: '',
    email: '',
    staffId: '',
    roleId: ''
  };

  roles: Role[] = [];
  staffs: Staff[] = [];
  isManualMode = false;
  message = '';
  loading = false;

  constructor(
    private usersService: UsersService,
    private rolesService: RolesService,
    
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRoles();
    this.loadStaffs();
  }

  // 🔹 Charger les rôles
  loadRoles(): void {
    this.rolesService.getAll().subscribe({
      next: (res) => (this.roles = res),
      error: (err) => console.error('❌ Erreur chargement rôles', err)
    });
  }

  // 🔹 Charger les employés
  loadStaffs(): void {
    this.staffsService.getAll().subscribe({
      next: (res) => {
        this.staffs = res;
        console.log('✅ Employés chargés :', this.staffs);
      },
      error: (err) => console.error('❌ Erreur chargement employés', err)
    });
  }

  // 🔹 Quand on choisit un employé ou le mode manuel
  onStaffChange(staffId?: string): void {
    if (staffId === 'manual') {
      this.isManualMode = true;
      this.user.staffId = '';
      this.user.username = '';
      this.user.email = '';
      return;
    }

    this.isManualMode = false;

    if (staffId) {
      const selected = this.staffs.find(s => s.id === staffId);
      if (selected) {
        this.user.staffId = selected.id;
        this.user.username = selected.fullName;
        this.user.email = selected.email ?? this.generateEmailFromName(selected.fullName);
      }
    }
  }

  // 🔹 Quand on tape un nom libre ou un staffId (UUID)
  onManualInput(fullNameOrId: string = ''): void {
    if (!fullNameOrId.trim()) {
      this.user.staffId = '';
      this.user.username = '';
      this.user.email = '';
      return;
    }

    // ✅ Vérifie si c’est un UUID (36 caractères + tirets)
    const isUuid = /^[0-9a-fA-F-]{36}$/.test(fullNameOrId.trim());
    let selected: Staff | undefined;

    if (isUuid) {
      selected = this.staffs.find(s => s.id === fullNameOrId.trim());
    } else {
      selected = this.staffs.find(
        s => s.fullName.toLowerCase() === fullNameOrId.toLowerCase()
      );
    }

    if (selected) {
      // ✅ Employé trouvé
      this.user.staffId = selected.id;
      this.user.username = selected.fullName;
      this.user.email = selected.email ?? this.generateEmailFromName(selected.fullName);
    } else {
      // ✍️ Aucun employé trouvé → saisie libre
      this.user.staffId = '';
      this.user.username = fullNameOrId;
      this.user.email = this.generateEmailFromName(fullNameOrId);
    }
  }

  // 🧠 Génération automatique d’un email à partir du nom complet
  private generateEmailFromName(fullName: string): string {
    const normalized = fullName
      .toLowerCase()
      .replace(/\s+/g, '.')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, ''); // Supprime les accents
    return `${normalized}@Septeo.com`;
  }

  // 🔹 Ajouter un utilisateur
  addUser(): void {
    if (!this.user.username || !this.user.email || !this.user.roleId) {
      this.message = '⚠️ Tous les champs sont obligatoires.';
      return;
    }

    this.loading = true;
    this.usersService.add(this.user).subscribe({
      next: () => {
        this.message = '✅ Utilisateur ajouté avec succès !';
        setTimeout(() => this.router.navigate(['/backoffice/users']), 1500);
      },
      error: (err) => {
        console.error('❌ Erreur création utilisateur', err);
        this.message = 'Erreur lors de la création.';
        this.loading = false;
      }
    });
  }

  // 🔙 Retour à la liste
  goBack(): void {
    this.router.navigate(['/backoffice/users']);
  }  */
}




/*
<div class="user-add-container" *ngIf="!loading">
  <div class="header">
    <button class="back-btn" (click)="goBack()">↩️ Retour</button>
    <h2>➕ Ajouter un utilisateur</h2>
  </div>

  <form (ngSubmit)="addUser()">
  
<!-- 👤 Employé -->
<div class="form-group">
  <label>Employé :</label>

  <!-- Sélecteur employé -->
  <select [(ngModel)]="user.staffId" name="staffId" (change)="onStaffChange(user.staffId)">
    <option value="">-- Sélectionner un employé --</option>
    <option *ngFor="let s of staffs" [value]="s.id">{{ s.fullName }}</option>
    <option value="manual">✍️ Autre (saisie manuelle)...</option>
  </select>

  <!-- Champ de saisie manuelle (mode recherche) -->
  <div class="search-input-wrapper" *ngIf="isManualMode">
    <span class="search-icon">🔍</span>
    <input
      type="text"
      class="manual-input"
      placeholder="Saisir ou rechercher un employé..."
      [(ngModel)]="user.username"
      name="username"
      (input)="onManualInput(user.username || '')"
      list="staffSuggestions"
    />

    <!-- ✅ Auto-complétion -->
    <datalist id="staffSuggestions">
      <option *ngFor="let s of staffs" [value]="s.fullName"></option>
    </datalist>
  </div>
</div>





    <!-- 🧑 Nom d’utilisateur -->
    <div class="form-group">
      <label>Nom d’utilisateur :</label>
      <input
        type="text"
        [(ngModel)]="user.username"
        name="username"
        placeholder="Nom d’utilisateur"
        required
      />
    </div>

    <!-- 📧 Email -->
    <div class="form-group">
      <label>Email :</label>
      <input
        type="email"
        [(ngModel)]="user.email"
        name="email"
        placeholder="exemple@entreprise.com"
        required
      />
    </div>

    <!-- 🎭 Rôle -->
    <div class="form-group">
      <label>Rôle :</label>
      <select [(ngModel)]="user.roleId" name="roleId" required>
        <option value="" disabled selected>-- Sélectionner un rôle --</option>
        <option *ngFor="let r of roles" [value]="r.id">{{ r.name }} - {{ r.description }}</option>
      </select>
    </div>

    <!-- 🔘 Boutons -->
    <div class="buttons">
      <button type="submit" class="save-btn">💾 Enregistrer</button>
      <button type="button" class="cancel-btn" (click)="goBack()">❌ Annuler</button>
    </div>
  </form>

  <p *ngIf="message" class="message">{{ message }}</p>
</div>

<div *ngIf="loading" class="loading">Chargement...</div>

*/