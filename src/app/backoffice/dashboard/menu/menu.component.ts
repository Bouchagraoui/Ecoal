import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AnalyticsComponent } from '../../analytics/analytics.component'; // ✅ Import direct

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule, AnalyticsComponent], // ✅ Ajout ici
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  // 🧩 Liste des modules à afficher
  menuItems = [
   // { title: 'Dashboard', icon: '📊', color: '#FF6136' },
    { title: 'Staffs', icon: '👥', color: '#2E3862' },
    { title: 'Utilisateurs', icon: '🧑‍💻', color: '#FF8A5A' },
    { title: 'Modules Applicatifs', icon: '🧩', color: '#3B82F6' },
    { title: 'Présence du Personnel', icon: '🕓', color: '#22C55E' },
    { title: 'Transport', icon: '🚌', color: '#EAB308' },
  //  { title: 'Sécurité', icon: '🔐', color: '#9B59B6' },
  //  { title: 'Paramètres', icon: '⚙️', color: '#64748B' }
  ];

  // 🔄 États d’interface
  loading = true;
  message = '';

  ngOnInit(): void {
    // ⏳ Simulation d’un chargement asynchrone
    setTimeout(() => {
      this.loading = false;
      this.message = '✅ Modules chargés avec succès.';
    }, 1000);
  }
}
