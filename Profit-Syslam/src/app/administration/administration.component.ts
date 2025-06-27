import { Component } from '@angular/core';

@Component({
  selector: 'app-administration',
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.css']
})
export class AdministrationComponent {
  activeSection: string = 'empresa'; // 'empresa', 'roles', 'permisos', 'sucursales', 'sistema'
  isModalOpen = false;
  editingUser: any = null;
  selectedUserForPermissions: any = null;
  userPermissions: { [userId: number]: { [moduleName: string]: string[] } } = {};

  userSearchTerm: string = '';
  get filteredUsers() {
    if (!this.userSearchTerm) {
      return this.userData;
    }
    const lowerCaseTerm = this.userSearchTerm.toLowerCase();
    return this.userData.filter(user =>
      user.nombre.toLowerCase().includes(lowerCaseTerm) ||
      user.usuario.toLowerCase().includes(lowerCaseTerm) ||
      user.puesto.toLowerCase().includes(lowerCaseTerm)
    );
  }

  businessInfo = {
    name: 'NOMBRE DE SU NEGOCIO',
    address: 'AV. SIEMPRE VIVA 742',
    neighborhood: 'COLONIA',
    cityState: 'CIUDAD, ESTADO',
    phone: 'MI TELEFONO',
    branchNumber: 1,
    logoUrl: 'assets/logo.png.png'
  };

  // Permisos adaptados a la estructura real de la aplicación
  permissionModules = [
    { name: 'Estadísticas', permissions: ['Ver'] },
    { name: 'Administración', permissions: ['Ver', 'Modificar'] },
    { name: 'Planes y Clases', permissions: ['Ver', 'Modificar'] },
    { name: 'Clientes', permissions: ['Ver', 'Modificar'] },
    { name: 'Inscripción de Clientes', permissions: ['Ver', 'Modificar'] },
    { name: 'Gestión de Membresías', permissions: ['Ver', 'Modificar'] },
    { name: 'Productos y Stock', permissions: ['Ver', 'Modificar'] },
    { name: 'Punto de Venta', permissions: ['Ver', 'Modificar'] }
  ];

  branchData = [
    { name: 'Sucursal Principal', address: 'Av. Siempre Viva 123, Centro' },
    { name: 'Sucursal Norte', address: 'Calle Falsa 456, Col. Norte' },
    { name: 'Sucursal Sur', address: 'Blvd. de los Sueños Rotos 789, Sur' }
  ];

  userData = [
    { id: 1, usuario: 'ADMINISTRADOR', nombre: 'Admin General', puesto: 'ADMINISTRADOR', email: 'admin@profit.com', telefono: '555-0101', pc: 'BDKLAP', permisos: 'ADMINISTRADOR' },
    { id: 2, usuario: 'VENTAS_01', nombre: 'Vendedor Principal', puesto: 'VENDEDOR', email: 'ventas@profit.com', telefono: '555-0102', pc: 'VENTASLAP', permisos: 'VENTAS' },
    { id: 3, usuario: 'CAJERO_M', nombre: 'Cajero Matutino', puesto: 'CAJERO', email: 'caja@profit.com', telefono: '555-0103', pc: 'CAJA_01', permisos: 'PUNTO DE VENTA' }
  ];

  systemSettings = {
    openingHours: {
      weekdays: { from: '09:00', to: '18:00' },
      saturdays: { from: '10:00', to: '14:00' },
      sundays: { from: '12:00', to: '12:00' } // Cerrado
    },
    taxRate: 16,
    smtp: {
      server: 'smtp.example.com',
      port: 587,
      user: 'user@example.com',
      pass: ''
    },
    regional: {
      currencySymbol: '$',
      timezone: 'America/Mexico_City',
      dateFormat: 'dd/MM/yyyy'
    },
    notifications: {
      emailsEnabled: true
    },
    security: {
      sessionTimeout: 30 // en minutos
    }
  };

  constructor() {
    // Al iniciar, cargamos los permisos por defecto para cada usuario (simulación)
    this.loadDefaultPermissions();
  }

  selectSection(section: string) {
    this.activeSection = section;
    if (section !== 'permisos') {
      this.selectedUserForPermissions = null; // Deseleccionamos al usuario si salimos de la pestaña de permisos
    }
  }

  // --- Lógica de Permisos ---
  loadDefaultPermissions() {
    this.userData.forEach(user => {
      this.userPermissions[user.id] = {};
      this.permissionModules.forEach(module => {
        // Por defecto, nadie tiene permisos
        this.userPermissions[user.id][module.name] = [];
      });
      // Damos todos los permisos al admin como ejemplo
      if (user.usuario === 'ADMINISTRADOR') {
        Object.keys(this.userPermissions[user.id]).forEach(moduleName => {
          const module = this.permissionModules.find(m => m.name === moduleName);
          if (module) {
            this.userPermissions[user.id][moduleName] = [...module.permissions];
          }
        });
      }
    });
  }

  editUserPermissions(user: any) {
    this.selectedUserForPermissions = user;
    this.activeSection = 'permisos';
  }

  hasPermission(moduleName: string, permission: string): boolean {
    if (!this.selectedUserForPermissions) return false;
    const userId = this.selectedUserForPermissions.id;
    return this.userPermissions[userId]?.[moduleName]?.includes(permission) || false;
  }

  togglePermission(moduleName: string, permission: string) {
    if (!this.selectedUserForPermissions) return;
    const userId = this.selectedUserForPermissions.id;
    const userModulePermissions = this.userPermissions[userId][moduleName];
    
    const index = userModulePermissions.indexOf(permission);
    if (index > -1) {
      userModulePermissions.splice(index, 1); // Quitar permiso
    } else {
      userModulePermissions.push(permission); // Añadir permiso
    }
  }

  savePermissions() {
    if (!this.selectedUserForPermissions) {
      alert('No hay un usuario seleccionado.');
      return;
    }
    const userName = this.selectedUserForPermissions.nombre;
    console.log('Guardando permisos para:', userName, this.userPermissions[this.selectedUserForPermissions.id]);
    alert(`Permisos guardados para ${userName}`);
    this.selectedUserForPermissions = null; // Opcional: deseleccionar después de guardar
  }

  saveSystemSettings() {
    console.log('Guardando configuración del sistema:', this.systemSettings);
    alert('Configuración del sistema guardada con éxito.');
  }

  clearCache() {
    alert('Caché del sistema limpiada (simulación).');
  }

  // --- Lógica del Modal de Usuario ---
  openModal(user: any = null) {
    this.editingUser = user ? { ...user } : { id: 0, usuario: '', nombre: '', puesto: '', email: '', telefono: '', pc: '', permisos: '' };
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.editingUser = null;
  }

  saveUser(user: any) {
    if (this.editingUser.id === 0) { // New user
      this.editingUser.id = this.getNewId();
      this.userData.push(this.editingUser);
    } else { // Existing user
      const index = this.userData.findIndex(u => u.id === this.editingUser.id);
      if (index !== -1) {
        this.userData[index] = this.editingUser;
      }
    }
    // No es necesario llamar a filterUsers, el getter se encarga.
    this.closeModal();
  }

  getNewId(): number {
    return this.userData.length > 0 ? Math.max(...this.userData.map(u => u.id)) + 1 : 1;
  }
} 