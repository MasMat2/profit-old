import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

type CatalogTab = 'tiposPlan' | 'metodosPago' | 'tiposClase' | 'categoriasProducto';

@Component({
  selector: 'app-catalogos-generales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogos-generales.component.html',
  styleUrls: ['./catalogos-generales.component.scss']
})
export class CatalogosGeneralesComponent implements OnInit {

  activeTab: CatalogTab = 'tiposPlan';
  showPaymentMethodModal = false;

  // Mock data
  tiposPlan = [
    { name: 'Básico', color: '#6c757d', description: 'Acceso estándar' },
    { name: 'Premium', color: '#f07c2e', description: 'Acceso total y clases' },
    { name: 'VIP', color: '#0dcaf0', description: 'Todos los beneficios y entrenador personal' }
  ];

  metodosPago = [
    { name: 'Efectivo', type: 'Efectivo', status: 'Activo' },
    { name: 'Tarjeta de Crédito', type: 'Tarjeta', status: 'Activo' },
    { name: 'Transferencia SPEI', type: 'Transferencia', status: 'Activo' },
    { name: 'Cheque', type: 'Otro', status: 'Inactivo' }
  ];

  tiposClase = [
    { name: 'Spinning', area: 'Salón Cardio', color: '#cc3340', duration: 50 },
    { name: 'Yoga', area: 'Salón Zen', color: '#03a673', duration: 60 },
    { name: 'Boxeo', area: 'Área de Combate', color: '#333', duration: 75 }
  ];
  
  categoriasProducto = [
    { name: 'Bebidas', description: 'Hidratantes, energéticas y proteicas.' },
    { name: 'Suplementos', description: 'Proteínas, creatinas y vitaminas.' },
    { name: 'Ropa', description: 'Ropa deportiva para hombre y mujer.' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

  selectTab(tab: CatalogTab) {
    this.activeTab = tab;
  }

  togglePaymentMethodStatus(metodo: any) {
    metodo.status = metodo.status === 'Activo' ? 'Inactivo' : 'Activo';
  }

  openPaymentMethodModal() {
    this.showPaymentMethodModal = true;
  }

  closePaymentMethodModal() {
    this.showPaymentMethodModal = false;
  }
} 