import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {
  menuItems = [
    {
      label: 'Administración',
      icon: 'fa-solid fa-gear',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Gestión de Planes', route: '/administracion/gestion-planes' },
        { label: 'Catálogos Generales', route: '/administracion/catalogos' },
        { label: 'Usuarios y Roles', route: '/administracion/usuarios-roles' },
        { label: 'Configuración del Sistema', route: '/administracion/configuracion' }
      ]
    },
    {
      label: 'Clientes',
      icon: 'fa-solid fa-users',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Tabla de clientes', route: '/clientes/tabla' },
        { label: 'Crear/Editar cliente', route: '/clientes/crear' },
        { label: 'Detalle de cliente', route: '/clientes/detalle' }
      ]
    },
    {
      label: 'Clases',
      icon: 'fa-solid fa-person-chalkboard',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Calendario de clases', route: '/clases/calendario' },
        { label: 'Alta de clases', route: '/clases/alta' },
        { label: 'Inscripción y cancelación', route: '/clases/inscripcion' }
      ]
    },
    {
      label: 'Asistencia',
      icon: 'fa-solid fa-hand-pointer',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Registro de entradas', route: '/asistencia/registro' },
        { label: 'Búsqueda por nombre o QR', route: '/asistencia/busqueda' },
        { label: 'Resumen diario', route: '/asistencia/resumen' }
      ]
    },
    {
      label: 'Punto de Venta',
      icon: 'fa-solid fa-cash-register',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Ventas rápidas', route: '/puntodeventa/ventas' },
        { label: 'Tickets', route: '/puntodeventa/tickets' },
        { label: 'Historial de transacciones', route: '/puntodeventa/historial' }
      ]
    },
    {
      label: 'Inventario',
      icon: 'fa-solid fa-boxes-stacked',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Lista de productos', route: '/inventario/productos' },
        { label: 'Entradas/salidas de stock', route: '/inventario/movimientos' },
        { label: 'Reabastecimiento', route: '/inventario/reabastecimiento' }
      ]
    },
    {
      label: 'Cobranza',
      icon: 'fa-solid fa-sack-dollar',
      expanded: false,
      route: null,
      submenu: [
        { label: 'Registro de pagos', route: '/cobranza/pagos' },
        { label: 'Estado de cuenta', route: '/cobranza/estado-cuenta' },
        { label: 'Generación de comprobantes', route: '/cobranza/comprobantes' }
      ]
    }
  ];
} 