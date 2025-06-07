import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

type UserTab = 'users' | 'roles' | 'permissions';

@Component({
  selector: 'app-usuarios-roles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios-roles.component.html',
  styleUrls: ['./usuarios-roles.component.scss']
})
export class UsuariosRolesComponent implements OnInit {

  activeTab: UserTab = 'users';
  showUserModal = false;

  // Mock data
  users = [
    { name: 'Admin Principal', email: 'admin@profit.com', role: 'Administrador', status: 'Activo', lastAccess: '2024-06-06 10:00 AM' },
    { name: 'Recepcionista 1', email: 'recepcion1@profit.com', role: 'Recepción', status: 'Activo', lastAccess: '2024-06-06 09:30 AM' },
    { name: 'Entrenador Nocturno', email: 'coach.noche@profit.com', role: 'Entrenador', status: 'Inactivo', lastAccess: '2024-05-20 08:00 PM' }
  ];

  roles = [
    { name: 'Administrador', description: 'Acceso total al sistema.' },
    { name: 'Recepción', description: 'Gestión de clientes, asistencia y punto de venta.' },
    { name: 'Entrenador', description: 'Gestión de clases y rutinas.' }
  ];

  permissions: { [key: string]: string[] } = {
    'Administración': ['Ver', 'Crear', 'Editar', 'Eliminar'],
    'Clientes': ['Ver', 'Crear', 'Editar', 'Eliminar'],
    'Clases': ['Ver', 'Crear', 'Editar', 'Eliminar'],
    'Asistencia': ['Ver', 'Crear'],
    'Punto de Venta': ['Ver', 'Crear'],
    'Inventario': ['Ver', 'Crear', 'Editar'],
    'Cobranza': ['Ver', 'Crear']
  };

  constructor() { }

  ngOnInit(): void {
  }
  
  selectTab(tab: UserTab) {
    this.activeTab = tab;
  }

  openUserModal() {
    this.showUserModal = true;
  }

  closeUserModal() {
    this.showUserModal = false;
  }
  
  getObjectKeys(obj: object) {
    return Object.keys(obj);
  }
} 