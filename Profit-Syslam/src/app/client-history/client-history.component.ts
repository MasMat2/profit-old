import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-client-history',
  templateUrl: './client-history.component.html',
  styleUrls: ['./client-history.component.css']
})
export class ClientHistoryComponent implements OnInit {

  activeSubTab: 'memberships' | 'payments' = 'memberships';

  memberships: any[] = [];
  payments: any[] = [];

  constructor() { }

  ngOnInit(): void {
    // Mock data - in a real app, this would be fetched after searching for a client
    this.memberships = [
      { plan: 'Plan Premium', startDate: '2023-01-15', endDate: '2023-12-14', status: 'Activo' },
      { plan: 'Plan Básico', startDate: '2022-01-15', endDate: '2022-12-14', status: 'Expirado' }
    ];

    this.payments = [
      { id: 'TXN-10345', date: '2023-11-15', concept: 'Renovación Plan Premium', amount: 49.99, method: 'Tarjeta de Crédito', methodIcon: 'fas fa-credit-card' },
      { id: 'TXN-10289', date: '2023-10-15', concept: 'Renovación Plan Premium', amount: 49.99, method: 'Tarjeta de Crédito', methodIcon: 'fas fa-credit-card' },
      { id: 'TXN-09876', date: '2023-09-15', concept: 'Clase de Yoga Adicional', amount: 15.00, method: 'Efectivo', methodIcon: 'fas fa-money-bill-wave' }
    ];
  }

} 