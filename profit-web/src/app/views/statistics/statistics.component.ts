import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatisticsService, RevenueStatistics } from '@services/statistics.service';
import { GenderStatisticsComponent } from './gender/gender-statistics.component';

export enum StatType {
  GENDER = 'gender',
  AGE = 'age',
  PLAN_USERS = 'plan-users',
  NEW_ENROLLMENTS = 'new-enrollments',
  BALANCE = 'balance',
  DEBTS = 'debts',
  PAYMENT_TYPES = 'payment-types',
  ACTIVE_MEMBERSHIPS = 'active-memberships',
  REVENUE = 'revenue',
  CLIENT_TYPES = 'client-types',
  ACCESS_LOG = 'access-log'
}

export interface StatCard {
  id: string;
  type: string;
  title: string;
  icon: string;
  expanded: boolean;
  loading: boolean;
  data?: any;
}

export interface StatOption {
  type: StatType;
  title: string;
  description: string;
  icon: string;
}

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, GenderStatisticsComponent],
  selector: 'app-statistics',
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.css']
})
export class StatisticsComponent implements OnInit {

    availableStats: StatOption[] = [
      { type: StatType.GENDER, title: 'Distribución por Género', description: 'Análisis de clientes por género', icon: 'fa-venus-mars' },
      { type: StatType.AGE, title: 'Distribución por Edad', description: 'Rangos de edad de clientes', icon: 'fa-calendar-alt' },
      { type: StatType.PLAN_USERS, title: 'Usuarios por Paquete', description: 'Clientes en cada plan', icon: 'fa-box-open' },
      { type: StatType.NEW_ENROLLMENTS, title: 'Inscripciones y Bajas', description: 'Nuevos y clientes dados de baja', icon: 'fa-users' },
      { type: StatType.BALANCE, title: 'Saldo al Corte', description: 'Balance financiero actual', icon: 'fa-balance-scale' },
      { type: StatType.DEBTS, title: 'Deudas', description: 'Pagos pendientes', icon: 'fa-exclamation-triangle' },
      { type: StatType.PAYMENT_TYPES, title: 'Tipos de Pago', description: 'Métodos de pago utilizados', icon: 'fa-credit-card' },
      { type: StatType.ACTIVE_MEMBERSHIPS, title: 'Membresías Activas', description: 'Planes activos actuales', icon: 'fa-id-card' },
      { type: StatType.REVENUE, title: 'Ingresos', description: 'Análisis de ingresos', icon: 'fa-chart-line' },
      { type: StatType.CLIENT_TYPES, title: 'Tipos de Clientes', description: 'Categorización de clientes', icon: 'fa-user-tag' },
      { type: StatType.ACCESS_LOG, title: 'Registro de Accesos', description: 'Historial de accesos', icon: 'fa-door-open' }
    ];

    activeCards: StatCard[] = [];
    showStatSelector: boolean = false;

    constructor(
      private statisticsService: StatisticsService,
    ) {
    }

    
    public ngOnInit(): void {
      // Start with gender statistics by default
      this.addStatistic(StatType.GENDER);
    }

    addStatistic(type: StatType): void {
      // Check if already added
      if (this.activeCards.some(card => card.type === type)) {
        return;
      }

      const option = this.availableStats.find(s => s.type === type);
      if (!option) return;

      const card: StatCard = {
        id: `${type}-${Date.now()}`,
        type: type,
        title: option.title,
        icon: option.icon,
        expanded: true,
        loading: true,
        data: null
      };

      this.activeCards.push(card);
      this.loadStatisticData(card);
      this.showStatSelector = false;
    }

    removeStatistic(cardId: string): void {
      this.activeCards = this.activeCards.filter(card => card.id !== cardId);
    }

    toggleExpanded(cardId: string): void {
      const card = this.activeCards.find(c => c.id === cardId);
      if (card) {
        card.expanded = !card.expanded;
      }
    }

    loadStatisticData(card: StatCard): void {
      card.loading = true;

      switch (card.type) {
        case StatType.GENDER:
          card.loading = false;
          break;
        // Add other cases as we implement them
        default:
          // Placeholder for future statistics
          setTimeout(() => {
            card.data = { message: 'Próximamente disponible' };
            card.loading = false;
          }, 500);
      }
    }

    getAvailableStats(): StatOption[] {
      return this.availableStats.filter(stat => 
        !this.activeCards.some(card => card.type === stat.type)
      );
    }

} 