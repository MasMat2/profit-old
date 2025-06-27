import { Component, OnInit } from '@angular/core';
import { differenceInDays, isAfter, isBefore, addMonths } from 'date-fns';

// --- INTERFAZ PARA LAS MEMBRESÍAS ---
export interface Membership {
  id: number;
  clientName: string;
  clientId: number;
  planName: string;
  startDate: Date;
  endDate: Date;
  nextBillingDate: Date;
  status: 'Activa' | 'Próxima a vencer' | 'Vencida' | 'Inactiva';
  autoRenew: boolean;
}

@Component({
  selector: 'app-membership-management',
  templateUrl: './membership-management.component.html',
  styleUrls: ['./membership-management.component.css']
})
export class MembershipManagementComponent implements OnInit {

  allMemberships: Membership[] = [];
  filteredMemberships: Membership[] = [];
  activeFilter: 'all' | 'active' | 'expiring' | 'expired' = 'all';
  searchTerm: string = '';

  constructor() { }

  ngOnInit(): void {
    this.loadMockData();
    this.processMemberships();
  }

  // --- LÓGICA DE DATOS Y ESTADOS ---

  loadMockData() {
    const today = new Date();
    const addDays = (date: Date, days: number): Date => {
        const result = new Date(date);
        result.setDate(result.getDate() + days);
        return result;
    };
    this.allMemberships = [
      { id: 1, clientName: 'Ana García', clientId: 101, planName: 'Plan Mensual', startDate: new Date(2024, 5, 15), endDate: new Date(2024, 6, 15), nextBillingDate: new Date(2024, 6, 15), status: 'Activa', autoRenew: true },
      { id: 2, clientName: 'Carlos Martinez', clientId: 102, planName: 'Plan Anual', startDate: new Date(2024, 0, 1), endDate: new Date(2025, 0, 1), nextBillingDate: new Date(2025, 0, 1), status: 'Activa', autoRenew: true },
      { id: 3, clientName: 'Sofía López', clientId: 103, planName: 'Acceso Fin de Semana', startDate: new Date(2024, 5, 20), endDate: new Date(2024, 6, 20), nextBillingDate: new Date(2024, 6, 20), status: 'Activa', autoRenew: false },
      { id: 4, clientName: 'Javier Hernández', clientId: 104, planName: 'Plan Mensual', startDate: new Date(), endDate: addDays(new Date(), 5), nextBillingDate: addDays(new Date(), 5), status: 'Activa', autoRenew: true }, // Próxima a vencer
      { id: 5, clientName: 'Laura Rodriguez', clientId: 105, planName: 'Plan Mensual', startDate: new Date(2024, 4, 10), endDate: new Date(2024, 5, 10), nextBillingDate: new Date(2024, 5, 10), status: 'Vencida', autoRenew: false }, // Vencida
    ];
  }

  processMemberships() {
    this.allMemberships.forEach(mem => {
      mem.status = this.calculateStatus(mem);
    });
    this.applyFilters();
  }

  calculateStatus(membership: Membership): 'Activa' | 'Próxima a vencer' | 'Vencida' | 'Inactiva' {
    const today = new Date();
    if (isAfter(today, membership.endDate)) {
      return 'Vencida';
    }
    if (differenceInDays(membership.endDate, today) <= 7) {
      return 'Próxima a vencer';
    }
    return 'Activa';
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Activa': return 'status-active';
      case 'Próxima a vencer': return 'status-expiring';
      case 'Vencida': return 'status-expired';
      case 'Inactiva': return 'status-inactive';
      default: return '';
    }
  }

  // --- FILTROS Y ACCIONES ---

  filterMemberships(filter: 'all' | 'active' | 'expiring' | 'expired') {
    this.activeFilter = filter;
    this.applyFilters();
  }

  applyFilters() {
    let tempMemberships = [...this.allMemberships];

    // 1. Filtrar por estado (el filtro activo)
    if (this.activeFilter !== 'all') {
      const statusMap = {
        'active': 'Activa',
        'expiring': 'Próxima a vencer',
        'expired': 'Vencida'
      };
      tempMemberships = tempMemberships.filter(m => m.status === statusMap[this.activeFilter]);
    }

    // 2. Filtrar por término de búsqueda
    if (this.searchTerm && this.searchTerm.trim() !== '') {
      const lowerCaseSearch = this.searchTerm.toLowerCase();
      tempMemberships = tempMemberships.filter(m => 
        m.clientName.toLowerCase().includes(lowerCaseSearch) ||
        m.planName.toLowerCase().includes(lowerCaseSearch)
      );
    }

    this.filteredMemberships = tempMemberships;
  }

  renewMembership(membershipId: number) {
    const membership = this.allMemberships.find(m => m.id === membershipId);
    if (membership && membership.autoRenew) {
      console.log(`Simulando cobro para la membresía #${membershipId}...`);
      membership.startDate = new Date(membership.nextBillingDate);
      membership.endDate = addMonths(membership.endDate, 1);
      membership.nextBillingDate = addMonths(membership.nextBillingDate, 1);
      console.log(`¡Cobro exitoso! Nueva fecha de vencimiento: ${membership.endDate.toLocaleDateString()}`);
      this.processMemberships();
    }
  }

  toggleAutoRenew(membershipId: number) {
    const membership = this.allMemberships.find(m => m.id === membershipId);
    if (membership) {
      membership.autoRenew = !membership.autoRenew;
      console.log(`Renovación automática para #${membershipId} es ahora ${membership.autoRenew}`);
    }
  }
}