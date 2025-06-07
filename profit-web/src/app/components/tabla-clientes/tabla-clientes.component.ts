import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tabla-clientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tabla-clientes.component.html',
  styleUrls: ['./tabla-clientes.component.scss']
})
export class TablaClientesComponent implements OnInit {

  // Mock data for the table
  clientes = [
    { id: 1, nombre: 'Ana García', telefono: '5512345678', email: 'ana.garcia@email.com', membresia: 'Premium', alta: '2023-01-15', ultimaAsistencia: '2024-06-05', sucursal: 'Centro', estado: 'Activo', selected: false },
    { id: 2, nombre: 'Carlos Martínez', telefono: '5587654321', email: 'carlos.m@email.com', membresia: 'Básico', alta: '2023-03-22', ultimaAsistencia: '2024-06-03', sucursal: 'Norte', estado: 'Activo', selected: false },
    { id: 3, nombre: 'Luisa Fernández', telefono: '5555555555', email: 'luisa.f@email.com', membresia: 'Sin membresía', alta: '2023-05-10', ultimaAsistencia: '2024-04-12', sucursal: 'Centro', estado: 'Inactivo', selected: false },
    { id: 4, nombre: 'Javier Rodríguez', telefono: '5511223344', email: 'javier.r@email.com', membresia: 'Premium', alta: '2022-11-30', ultimaAsistencia: '2024-02-01', sucursal: 'Sur', estado: 'Activo', selected: false }
  ];
  
  filteredClientes = [...this.clientes];
  
  selectAll = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  onSearch(event: Event) {
    const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
    this.filteredClientes = this.clientes.filter(cliente => 
      cliente.nombre.toLowerCase().includes(searchTerm) ||
      cliente.email.toLowerCase().includes(searchTerm) ||
      cliente.telefono.includes(searchTerm)
    );
  }

  toggleSelectAll() {
    this.selectAll = !this.selectAll;
    this.filteredClientes.forEach(c => c.selected = this.selectAll);
  }

  checkIfAllSelected() {
    this.selectAll = this.filteredClientes.every(c => c.selected);
  }

  getSelectedCount(): number {
    return this.filteredClientes.filter(c => c.selected).length;
  }
  
  viewClientDetails(clienteId: number) {
    this.router.navigate(['/clientes/detalle', clienteId]);
  }
} 