import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrls: ['./analytics.component.css']
})
export class AnalyticsComponent implements OnInit {
  totalCourses = 36;
  totalLessons = 41;
  attendanceRate = 80.5;
  continueList = [
    { name: 'Clara David', status: '🟢 En ligne' },
    { name: 'Mike Clark', status: '🟡 Absent' },
    { name: 'Jessica Smith', status: '🔴 Hors ligne' },
    { name: 'John Smith', status: '🟢 En ligne' },
  ];

  ngOnInit(): void {
    this.createLineChart();
    this.createBarChart();
  }

  // 📈 Graphique principal (line)
  createLineChart(): void {
    new Chart('lineChart', {
      type: 'line',
      data: {
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
        datasets: [
          {
            label: 'Participation',
            data: [2.4, 3.2, 2.8, 3.5, 2.9, 3.1],
            borderColor: '#FF6136',
            backgroundColor: 'rgba(255, 97, 54, 0.2)',
            fill: true,
            tension: 0.4,
            pointRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }

  // 📊 Graphique secondaire (bar)
  createBarChart(): void {
    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: ['Quiz 1', 'Quiz 2', 'Quiz 3', 'Quiz 4'],
        datasets: [
          {
            label: 'Résultats',
            data: [80, 65, 90, 75],
            backgroundColor: ['#2E3862', '#FF6136', '#FF8A5A', '#2E3862']
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
  }
}
