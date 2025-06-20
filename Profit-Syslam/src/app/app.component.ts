import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isLoggedIn: boolean = false;
  selectedComponent: string = 'dashboard';
  activeMenu: string = 'dashboard';
  accordions: { [key: string]: boolean } = {};

  menuSections = [
    {
      title: 'PRINCIPAL',
      items: [
        { id: 'dashboard', name: 'Estadísticas', icon: 'fas fa-chart-pie' },
        { id: 'administration', name: 'Administración', icon: 'fas fa-building' }
      ]
    },
    {
      title: 'GESTIÓN',
      items: [
        { 
          id: 'plans-accordion', 
          name: 'Planes y Clases', 
          icon: 'fas fa-layer-group',
          children: [
            { id: 'category-plans', name: 'Categoría/Planes' },
            { id: 'classes-management', name: 'Clases' }
          ]
        },
        { id: 'client-management', name: 'Clientes', icon: 'fas fa-users' }
      ]
    },
    {
      title: 'INVENTARIO Y VENTAS',
      items: [
        { id: 'products', name: 'Productos y Stock', icon: 'fas fa-box-open' },
        { id: 'point-of-sale', name: 'Punto de Venta', icon: 'fas fa-cash-register' }
      ]
    }
  ];

  constructor() {
    // Revisa si ya existe una sesión al cargar la app
    if (sessionStorage.getItem('isLoggedIn')) {
      this.isLoggedIn = true;
    }
  }

  onLoginSuccess() {
    this.isLoggedIn = true;
    sessionStorage.setItem('isLoggedIn', 'true');
  }

  selectComponent(componentName: string) {
    this.selectedComponent = componentName;
    this.activeMenu = componentName;
  }

  toggleAccordion(menuName: string) {
    this.accordions[menuName] = !this.accordions[menuName];
  }

  logout() {
    this.isLoggedIn = false;
    sessionStorage.removeItem('isLoggedIn');
  }
} 