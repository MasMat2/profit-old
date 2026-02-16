import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticsService } from '@services/statistics.service';
import { StatCard } from '../statistics.component';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  selector: 'app-gender-statistics',
  templateUrl: './gender-statistics.component.html',
  styleUrls: ['./gender-statistics.component.css']
})
export class GenderStatisticsComponent implements OnInit {

    card: StatCard = {
        id: `gender-${Date.now()}`,
        type: 'gender',
        title: 'Genero',
        icon: 'fas fa-chart-bar',
        expanded: true,
        loading: true,
        data: null
    };

    constructor(
      private statisticsService: StatisticsService,
    ) {
    }

    ngOnInit(): void {
      this.loadGenderStatistics();
    }

    private loadGenderStatistics(): void {
      this.statisticsService.getGenderStatistics().subscribe({
        next: (data) => {
          const totalClients = data.reduce((sum, stat) => sum + stat.count, 0);
          this.card.data = {
            stats: data,
            totalClients: totalClients
          };
          this.card.loading = false;
        },
        error: (error) => {
          console.error('Error loading gender statistics:', error);
          this.card.data = { error: 'Error al cargar datos' };
          this.card.loading = false;
        }
      });
    }

    getPercentage(count: number, total: number): number {
      return total > 0 ? (count / total) * 100 : 0;
    }

    getGenderColor(gender: string): string {
      const colors: Record<string, string> = {
        'Masculino': '#3b82f6',
        'Femenino': '#ec4899',
        'Otro': '#8b5cf6',
        'No especificado': '#6b7280'
      };
      return colors[gender] || '#6b7280';
    }

} 