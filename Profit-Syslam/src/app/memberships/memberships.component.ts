import { Component, OnInit } from '@angular/core';
import { ClientDataService } from '../services/client-data.service';
import { isBefore, isAfter, subDays, addDays } from 'date-fns';

@Component({
  selector: 'app-memberships',
  templateUrl: './memberships.component.html',
  styleUrls: ['./memberships.component.css']
})
export class MembershipsComponent implements OnInit {

  allClients: any[] = [];
  filteredClients: any[] = [];
  
  activeFilter: 'all' | 'active' | 'expiring' | 'expired' = 'all';

  constructor(private clientDataService: ClientDataService) { }

  ngOnInit(): void {
    this.clientDataService.clients$.subscribe(clients => {
      this.allClients = clients;
      this.applyFilter('all'); // Mostramos todos por defecto
    });
  }

  get activeCount(): number {
    const now = new Date();
    return this.allClients.filter(c => isAfter(new Date(c.endDate), now)).length;
  }

  get expiringCount(): number {
    const now = new Date();
    const in7Days = addDays(now, 7);
    return this.allClients.filter(c => {
      const endDate = new Date(c.endDate);
      return isAfter(endDate, now) && isBefore(endDate, in7Days);
    }).length;
  }

  get expiredCount(): number {
    const now = new Date();
    return this.allClients.filter(c => isBefore(new Date(c.endDate), now)).length;
  }

  applyFilter(filter: 'all' | 'active' | 'expiring' | 'expired'): void {
    this.activeFilter = filter;
    const now = new Date();
    const in7Days = addDays(now, 7);

    switch (filter) {
      case 'active':
        this.filteredClients = this.allClients.filter(c => isAfter(new Date(c.endDate), now));
        break;
      case 'expiring':
        this.filteredClients = this.allClients.filter(c => {
          const endDate = new Date(c.endDate);
          return isAfter(endDate, now) && isBefore(endDate, in7Days);
        });
        break;
      case 'expired':
        this.filteredClients = this.allClients.filter(c => isBefore(new Date(c.endDate), now));
        break;
      default:
        this.filteredClients = this.allClients;
        break;
    }
  }
} 