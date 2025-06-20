import { Component, OnInit } from '@angular/core';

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

  activeTab: 'list' | 'documents' | 'history' = 'list';
  clients: any[] = [];
  isWizardOpen = false;
  newClient: any = {};
  wizardStep = 1;

  constructor() { }

  ngOnInit(): void {
    // Datos de ejemplo para la lista de clientes
    this.clients = [
      { id: 'CF-1023', name: 'Juan Pérez García', plan: 'Plan Premium', startDate: '2023-01-15', status: 'Activo' },
      { id: 'CF-1024', name: 'Maria López Hernández', plan: 'Plan Básico', startDate: '2023-03-22', status: 'Activo' },
      { id: 'CF-1025', name: 'Carlos Sánchez M.', plan: 'Plan Premium', startDate: '2022-11-30', status: 'Inactivo' }
    ];
  }

  openWizard(): void {
    this.isWizardOpen = true;
    this.wizardStep = 1;
    this.newClient = {}; // Reiniciar el objeto del cliente
  }

  closeWizard(): void {
    this.isWizardOpen = false;
  }

  nextStep(): void {
    if (this.wizardStep < 4) {
      this.wizardStep++;
    }
  }

  previousStep(): void {
    if (this.wizardStep > 1) {
      this.wizardStep--;
    }
  }

  // Lógica para el wizard que se había perdido
  get progress(): number {
    return (this.wizardStep - 1) * 33.33;
  }

  submitWizard(): void {
    console.log('Cliente nuevo guardado:', this.newClient);
    this.clients.push({
        id: `CF-${Math.floor(Math.random() * 1000) + 1000}`,
        name: `${this.newClient.firstName} ${this.newClient.lastName}`,
        plan: this.newClient.plan,
        startDate: new Date().toISOString().split('T')[0],
        status: 'Activo'
    });
    this.closeWizard();
  }
} 