import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { addDays, subDays, formatISO } from 'date-fns';

@Injectable({
  providedIn: 'root'
})
export class ClientDataService {
  private initialClients = [
    // Cliente Vencido
    { id: 'CF-1024', name: 'Ana Torres', plan: 'Plan Premium', startDate: '2023-05-15', status: 'Inactivo', 
      endDate: formatISO(subDays(new Date(), 15), { representation: 'date' }) },
    // Cliente Activo (lejos de vencer)
    { id: 'CF-1025', name: 'Luis Vega', plan: 'Plan Básico', startDate: '2023-05-20', status: 'Activo',
      endDate: formatISO(addDays(new Date(), 45), { representation: 'date' }) },
    // Cliente Próximo a Vencer
    { id: 'CF-1026', name: 'Sofia Reyes', plan: 'Clase de Yoga', startDate: '2023-06-01', status: 'Activo',
      endDate: formatISO(addDays(new Date(), 5), { representation: 'date' }) },
    // Cliente Activo
    { id: 'CF-1027', name: 'Carlos Mendoza', plan: 'Plan Premium', startDate: '2023-06-05', status: 'Activo',
      endDate: formatISO(addDays(new Date(), 90), { representation: 'date' }) },
    // Otro Cliente Próximo a Vencer
    { id: 'CF-1028', name: 'Laura Gómez', plan: 'Plan Básico', startDate: '2023-06-10', status: 'Activo',
      endDate: formatISO(addDays(new Date(), 2), { representation: 'date' }) },
  ];

  private readonly _clients = new BehaviorSubject<any[]>(this.initialClients);
  readonly clients$ = this._clients.asObservable();

  getClients(): any[] {
    return this._clients.getValue();
  }

  private setClients(clients: any[]): void {
    this._clients.next(clients);
  }

  addClient(client: any): void {
    const currentClients = this.getClients();
    this.setClients([...currentClients, client]);
  }
} 