import { Component, OnInit } from '@angular/core';
import { ClientDataService } from '../services/client-data.service';

// Reutilizamos modelos de datos que ya existen en otros componentes
// En una app real, estarían en archivos compartidos
interface Categoria {
  id: number;
  name: string;
}
interface Plan {
  id: number;
  categoryId: number;
  name: string;
  price: number;
  duration: number; // en días
}

@Component({
  selector: 'app-client-management',
  templateUrl: './client-management.component.html',
  styleUrls: ['./client-management.component.css']
})
export class ClientManagementComponent implements OnInit {

  activeTab: 'details' | 'documents' | 'history' = 'details';
  clients: any[] = [];
  filteredClients: any[] = [];
  searchTerm: string = '';
  
  // Se eliminan las propiedades del wizard y del modal
  selectedClient: any = null;
  clientForDocuments: any = null;

  constructor(private clientDataService: ClientDataService) { }

  ngOnInit(): void {
    this.clientDataService.clients$.subscribe(clients => {
      this.clients = clients;
      this.filterClients();
    });
    this.selectedClient = null;
  }

  filterClients(): void {
    if (this.searchTerm) {
      this.filteredClients = this.clients.filter(client =>
        client.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        client.plan.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredClients = this.clients;
    }
  }

  // Se añade esta función para poder agregar el cliente desde el padre
  addClientToList(newClient: any) {
    this.clients.unshift(newClient); // Añade el nuevo cliente al principio de la lista
  }

  viewClientContract(client: any): void {
    this.clientForDocuments = client;
    this.activeTab = 'documents';
  }

  // Se eliminan openWizard, closeWizard, nextStep, previousStep, submitWizard
  // Se eliminan viewClient, closeViewModal
} 