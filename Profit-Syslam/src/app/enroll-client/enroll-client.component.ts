import { Component, OnInit } from '@angular/core';
import { Plan, Category } from '../app.models';
import { ClientDataService } from '../services/client-data.service';

@Component({
  selector: 'app-enroll-client',
  templateUrl: './enroll-client.component.html',
  styleUrls: ['./enroll-client.component.css']
})
export class EnrollClientComponent implements OnInit {
  
  newClient: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    gender: '',
    address: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    planId: null,
    paymentDetails: {
      method: null,
      reference: ''
    }
  };
  wizardStep = 1;
  enrollmentComplete = false;
  showTicketModal = false;
  lastEnrolledClientData: any = null;

  steps = [
    { label: 'Datos Personales' },
    { label: 'Selección de Plan' },
    { label: 'Info Adicional' },
    { label: 'Procesar Pago' },
    { label: 'Confirmación' }
  ];

  // --- Datos para la selección de planes ---
  allCategories: Category[] = [
    { id: 1, name: 'Acceso General', description: 'Acceso a todas las áreas comunes.' },
    { id: 2, name: 'Clases de Yoga', description: 'Acceso exclusivo a clases de yoga.' },
    { id: 3, name: 'Entrenamiento Personalizado', description: 'Incluye sesiones con entrenador.' }
  ];
  allPlans: Plan[] = [
    { id: 101, categoryId: 1, name: 'Acceso Básico Mensual', description: 'Acceso de 8am a 5pm.', price: 29.99, duration: 30 },
    { id: 102, categoryId: 1, name: 'Acceso VIP Mensual', description: 'Acceso ilimitado 24/7.', price: 49.99, duration: 30 },
    { id: 103, categoryId: 2, name: 'Paquete 10 Clases de Yoga', description: 'Válido por 3 meses.', price: 89.99, duration: 90 },
    { id: 104, categoryId: 3, name: 'Entrenamiento Personal 12 Sesiones', description: '12 sesiones con un entrenador certificado.', price: 250, duration: 60 }
  ];
  filteredPlans: Plan[] = [];
  selectedCategoryId: number | null = null;
  contractPreviewText: string = '';
  private storageKey = 'enrollClientFormState';

  constructor(private clientDataService: ClientDataService) { }

  public ngOnInit(): void {
    this.cargarEstadoFormulario();
  }

  public onCategoryChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const categoryId = selectElement.value ? parseInt(selectElement.value, 10) : null;
    this.selectedCategoryId = categoryId;
    
    if (this.selectedCategoryId) {
      this.filteredPlans = this.allPlans.filter(p => p.categoryId === this.selectedCategoryId);
    } else {
      this.filteredPlans = [];
    }
    this.newClient.planId = null; // Reseteamos la selección de plan
    this.guardarEstadoFormulario();
  }

  public get selectedPlan(): Plan | undefined {
    return this.allPlans.find(p => p.id === this.newClient.planId);
  }

  public get selectedPlanName(): string {
    return this.selectedPlan ? this.selectedPlan.name : 'No seleccionado';
  }

  public generateContractPreview(): void {
    const today = new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    const clientName = `${this.newClient.firstName || ''} ${this.newClient.lastName || ''}`;
    const plan = this.allPlans.find(p => p.id === this.newClient.planId);
    
    if (!clientName.trim() || !plan) {
      this.contractPreviewText = "Por favor, complete los datos personales y seleccione un plan para generar el contrato.";
      return;
    }

    this.contractPreviewText = `
------------------------------------------------------------------
** CONTRATO DE PRESTACIÓN DE SERVICIOS DE GIMNASIO **
------------------------------------------------------------------

FECHA: ${today}

PARTES DEL CONTRATO:
- PRESTADOR: Profit-Syslam Gym
- CLIENTE: ${clientName.toUpperCase()}
- EMAIL: ${this.newClient.email || 'No proporcionado'}

CLÁUSULAS:

1.  OBJETO DEL CONTRATO:
    El presente contrato tiene por objeto la prestación de servicios de gimnasio por parte de Profit-Syslam Gym al CLIENTE, bajo los términos y condiciones del plan seleccionado.

2.  PLAN SELECCIONADO:
    - Nombre del Plan: ${plan.name}
    - Descripción: ${plan.description}
    - Precio: ${new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(plan.price)}
    - Duración: ${plan.duration} días a partir de la fecha de inicio.

3.  DURACIÓN Y RENOVACIÓN:
    Este contrato tendrá una validez de ${plan.duration} días. La renovación no es automática.

4.  ACEPTACIÓN:
    El CLIENTE declara haber leído y aceptado todos los términos de este contrato al momento de su inscripción.


_________________________
Firma del Cliente
`;
  }

  public guardarEstadoFormulario(): void {
    const state = {
      newClient: this.newClient,
      wizardStep: this.wizardStep,
      selectedCategoryId: this.selectedCategoryId
    };
    localStorage.setItem(this.storageKey, JSON.stringify(state));
  }

  public cargarEstadoFormulario(): void {
    const savedState = localStorage.getItem(this.storageKey);
    if (savedState) {
      const state = JSON.parse(savedState);
      this.newClient = state.newClient;
      this.wizardStep = state.wizardStep;
      this.selectedCategoryId = state.selectedCategoryId;

      if (this.selectedCategoryId) {
        this.filteredPlans = this.allPlans.filter(p => p.categoryId === this.selectedCategoryId);
      }
    }
  }

  public limpiarEstadoFormulario(): void {
    localStorage.removeItem(this.storageKey);
  }

  public nextStep(): void {
    if (this.wizardStep < this.steps.length) { 
      this.wizardStep++;
      if (this.wizardStep === this.steps.length) { 
        this.generateContractPreview();
      }
      this.guardarEstadoFormulario();
    }
  }

  public previousStep(): void {
    if (this.wizardStep > 1) {
      this.wizardStep--;
      this.guardarEstadoFormulario();
    }
  }

  public submitWizard(): void {
    const newClientData = {
        id: `CF-${Math.floor(Math.random() * 1000) + 1000}`,
        name: `${this.newClient.firstName} ${this.newClient.lastName}`,
        plan: this.selectedPlan ? this.selectedPlan.name : 'Sin plan',
        startDate: new Date().toISOString().split('T')[0],
        status: 'Activo'
    };
    
    this.clientDataService.addClient(newClientData);

    this.lastEnrolledClientData = {
      clientName: newClientData.name,
      items: [{ 
        quantity: 1, 
        description: `Inscripción: ${newClientData.plan}`, 
        price: this.selectedPlan?.price 
      }],
      total: this.selectedPlan?.price,
      paymentMethod: this.newClient.paymentDetails.method,
      paymentReference: this.newClient.paymentDetails.reference
    };

    this.enrollmentComplete = true;
  }

  public generateTicket(): void {
    this.showTicketModal = true;
  }

  public startNewEnrollment(): void {
    this.resetWizard();
    this.enrollmentComplete = false;
    this.showTicketModal = false;
    this.lastEnrolledClientData = null;
  }
  
  public resetWizard(): void {

    this.newClient = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      gender: '',
      address: '',
      emergencyContactName: '',
      emergencyContactPhone: '',
      planId: null,
      paymentDetails: {
        method: null,
        reference: ''
      }
    };
    this.wizardStep = 1;
    this.selectedCategoryId = null;
    this.filteredPlans = [];
  }
} 