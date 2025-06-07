import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-cliente-detalle',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cliente-detalle.component.html',
  styleUrls: ['./cliente-detalle.component.scss']
})
export class ClienteDetalleComponent implements OnInit {
  
  clienteForm: FormGroup;
  isNewClient = true;
  pageTitle = 'Crear Cliente';
  clientId: string | null = null;

  // Mock data
  pagos = [
    { fecha: '2024-06-01', concepto: 'Membresía Premium Junio', monto: 599.00, estado: 'Pagado' },
    { fecha: '2024-05-01', concepto: 'Membresía Premium Mayo', monto: 599.00, estado: 'Pagado' },
    { fecha: '2024-04-30', concepto: 'Bebida energética', monto: 35.00, estado: 'Pagado' }
  ];
  
  accesos = [
    { fecha: '2024-06-05 08:00 AM', sucursal: 'Centro', tipo: 'Entrada' },
    { fecha: '2024-06-03 08:05 AM', sucursal: 'Centro', tipo: 'Entrada' },
    { fecha: '2024-06-01 08:10 AM', sucursal: 'Norte', tipo: 'Entrada' }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.clienteForm = this.fb.group({
      nombreCompleto: [''],
      fechaNacimiento: [''],
      genero: [''],
      telefono: [''],
      email: [''],
      direccion: [''],
      tipoMembresia: [''],
      fechaInicioMembresia: [''],
      notas: [''],
      estado: ['Activo']
    });
  }

  ngOnInit(): void {
    this.clientId = this.route.snapshot.paramMap.get('id');
    
    if (this.clientId && this.clientId !== '0') {
      this.isNewClient = false;
      const mockClientData = {
        nombreCompleto: 'Ana García',
        fechaNacimiento: '1990-05-20',
        genero: 'Femenino',
        telefono: '5512345678',
        email: 'ana.garcia@email.com',
        direccion: 'Calle Falsa 123, Colonia Centro',
        tipoMembresia: 'Premium',
        fechaInicioMembresia: '2024-01-15',
        notas: 'Cliente referido por Carlos Martínez. Alergia al maní.',
        estado: 'Activo'
      };
      this.clienteForm.patchValue(mockClientData);
      this.pageTitle = `Detalle de ${mockClientData.nombreCompleto}`;
    }
  }

  goBack() {
    this.router.navigate(['/clientes/tabla']);
  }
} 