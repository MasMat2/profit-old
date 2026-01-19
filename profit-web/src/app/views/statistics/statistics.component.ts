import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClientService, GenderStatistic } from '@services/client.service';
import { PaymentService, RevenueStatistics } from '@services/payment.service';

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
  type: StatType;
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
  imports: [CommonModule, FormsModule],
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
      private clientService: ClientService,
      private paymentService: PaymentService
    ) {
    }

    
    public ngOnInit(): void {
      // Start with gender statistics by default
      this.addStatistic(StatType.GENDER);
      this.addStatistic(StatType.REVENUE);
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
          this.loadGenderStatistics(card);
          break;
        case StatType.REVENUE:
          this.loadRevenueStatistics(card);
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

    private loadGenderStatistics(card: StatCard): void {
      this.clientService.getGenderStatistics().subscribe({
        next: (data) => {
          const totalClients = data.reduce((sum, stat) => sum + stat.count, 0);
          card.data = {
            stats: data,
            totalClients: totalClients
          };
          card.loading = false;
        },
        error: (error) => {
          console.error('Error loading gender statistics:', error);
          card.data = { error: 'Error al cargar datos' };
          card.loading = false;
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

    private loadRevenueStatistics(card: StatCard, startDate?: string, endDate?: string): void {
      card.loading = true;
      this.paymentService.getRevenueStatistics(startDate, endDate).subscribe({
        next: (data: RevenueStatistics) => {
          card.data = {
            ...data,
            selectedStartDate: startDate || '',
            selectedEndDate: endDate || ''
          };
          card.loading = false;
        },
        error: (error) => {
          console.error('Error loading revenue statistics:', error);
          card.data = { error: 'Error al cargar datos de ingresos' };
          card.loading = false;
        }
      });
    }

    onRevenueDateChange(card: StatCard, startDate: string, endDate: string): void {
      this.loadRevenueStatistics(card, startDate, endDate);
    }

    formatCurrency(amount: number): string {
      return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
      }).format(amount);
    }

    formatMonth(monthKey: string): string {
      const [year, month] = monthKey.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1);
      return date.toLocaleDateString('es-MX', { year: 'numeric', month: 'short' });
    }

    getPaymentMethodColor(method: string): string {
      const colors: Record<string, string> = {
        'Efectivo': '#10b981',
        'Tarjeta': '#3b82f6',
        'Transferencia': '#8b5cf6',
        'No especificado': '#6b7280'
      };
      return colors[method] || '#6b7280';
    }

    getAvailableStats(): StatOption[] {
      return this.availableStats.filter(stat => 
        !this.activeCards.some(card => card.type === stat.type)
      );
    }

} 