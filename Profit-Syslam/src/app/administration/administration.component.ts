import { Component } from '@angular/core';

@Component({
  selector: 'app-administration',
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.css']
})
export class AdministrationComponent {
  activeSection = 'usuarios_roles'; // 'empresa', 'roles', 'permisos', 'sucursales', 'sistema'
  isModalOpen = false;
  editingUser: any = null;

  businessInfo = {
    name: 'NOMBRE DE SU NEGOCIO',
    address: 'DIRECCION',
    neighborhood: 'COLONIA',
    cityState: 'CIUDAD, ESTADO',
    phone: 'MI TELEFONO',
    branchNumber: 1,
    logoUrl: 'assets/logo.png.png'
  };

  permissionOptions = [
    'SOCIOS', 'CLASES', 'INSTRUCTORES', 'PRODUCTOS', 
    'CONTROL DE ALMACÉN', 'REPORTES DE VENTAS', 'CONTROL DE GASTOS', 
    'GRÁFICAS Y ESTADISTICAS', 'ASISTENCIA DE ALUMNOS', 
    'SUSCRIPCIONES VENCIDAS', 'INASISTENCIA', 'CONFIGURACIONES', 
    'USUARIOS', 'PUNTO DE VENTA', 'INSCRIPCIONES', 
    'COBRO DE MENSUALIDADES', 'VENTA DE PRODUCTOS (POS)'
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

  systemConfig = {
    horarios: [
      { day: 'Lunes a Viernes', open: '09:00', close: '18:00' },
      { day: 'Sábados', open: '10:00', close: '14:00' },
      { day: 'Domingos', open: '00:00', close: '00:00' }
    ],
    iva: 16,
    correo: {
      server: 'smtp.example.com',
      port: 587,
      user: 'user@example.com'
    }
  };

  selectSection(section: string) {
    this.activeSection = section;
  }

  // Modal methods
  openModal(user: any = null) {
    this.editingUser = user ? { ...user } : { id: this.getNewId(), usuario: '', nombre: '', puesto: '', email: '', telefono: '', pc: 'N/A', permisos: '' };
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.editingUser = null;
  }

  saveUser(user: any) {
    const index = this.userData.findIndex(u => u.id === user.id);
    if (index > -1) {
      // Editing existing user
      this.userData[index] = user;
    } else {
      // Adding new user
      this.userData.push(user);
    }
    this.closeModal();
  }

  getNewId(): number {
    return this.userData.length > 0 ? Math.max(...this.userData.map(u => u.id)) + 1 : 1;
  }
} 