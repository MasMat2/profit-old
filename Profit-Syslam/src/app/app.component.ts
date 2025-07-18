import { Component, Renderer2, OnInit } from '@angular/core';
import { Router } from '@angular/router';

// Interfaces para definir la estructura del menú y evitar errores de tipado
interface ChildMenuItem {
  id: string;
  name: string;
}

interface MenuItem {
  id: string;
  name: string;
  icon: string;
  children?: ChildMenuItem[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isLoggedIn = true; // Inicia como logueado para desarrollo
  selectedComponent: string = 'dashboard';
  activeMenu: string = 'dashboard';
  accordions: { [key: string]: boolean } = {};
  isDarkMode = false;

  menuSections: MenuSection[] = [
    {
      title: 'PRINCIPAL',
      items: [
        { id: 'dashboard', name: 'Estadísticas', icon: 'fas fa-chart-line' },
        { id: 'administration', name: 'Administración', icon: 'fas fa-building' },
        { id: 'access-monitor', name: 'Monitor de Acceso', icon: 'fas fa-video' }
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
            { id: 'classes', name: 'Clases' }
          ]
        },
        { 
          id: 'clients-accordion', 
          name: 'Clientes', 
          icon: 'fas fa-users',
          children: [
            { id: 'enroll-client', name: 'Inscribir Cliente' },
            { id: 'client-management', name: 'Gestionar Clientes' },
            { id: 'memberships-management', name: 'Gestión de Membresías' }
          ]
        }
      ]
    },
    {
      title: 'INVENTARIO Y VENTAS',
      items: [
        { id: 'products', name: 'Productos y Stock', icon: 'fas fa-box-open' },
        { id: 'point-of-sale', name: 'Punto de Venta', icon: 'fas fa-cash-register' },
        { id: 'user-cart', name: 'Carrito de Usuario', icon: 'fas fa-shopping-cart' }
      ]
    }
  ];

  constructor(private router: Router, private renderer: Renderer2) {
    // Revisa si ya existe una sesión al cargar la app
    if (sessionStorage.getItem('isLoggedIn')) {
      this.isLoggedIn = true;
    }
  }

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.isDarkMode = true;
      this.renderer.setAttribute(document.body, 'data-theme', 'dark');
    } else {
      this.renderer.setAttribute(document.body, 'data-theme', 'light');
    }
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    const theme = this.isDarkMode ? 'dark' : 'light';
    this.renderer.setAttribute(document.body, 'data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  onLoginSuccess() {
    this.isLoggedIn = true;
    sessionStorage.setItem('isLoggedIn', 'true');
  }

  selectComponent(componentName: string) {
    this.selectedComponent = componentName;
    this.activeMenu = componentName;

    // Lógica para cerrar otros acordeones
    Object.keys(this.accordions).forEach(key => {
      const section = this.menuSections.find(s => s.items.some(i => i.id === key));
      const item = section?.items.find(i => i.id === key);
      if (item && item.children && !item.children.some(c => c.id === componentName)) {
        // this.accordions[key] = false;
      }
    });
  }

  toggleAccordion(itemId: string) {
    this.accordions[itemId] = !this.accordions[itemId];
  }

  logout() {
    this.isLoggedIn = false;
    sessionStorage.removeItem('isLoggedIn');
  }
} 