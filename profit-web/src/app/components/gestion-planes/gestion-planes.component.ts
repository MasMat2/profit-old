import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gestion-planes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gestion-planes.component.html',
  styleUrls: ['./gestion-planes.component.scss']
})
export class GestionPlanesComponent implements OnInit {
  
  masterPlanForm: FormGroup;
  
  // Mock data for the table
  masterPlans = [
    { name: 'Machin', description: 'Acceso completo al gimnasio.', status: 'Activo', color: '#f07c2e', priority: 1 },
    { name: 'Ejecutivo', description: 'Acceso VIP y clases personalizadas.', status: 'Activo', color: '#0d6efd', priority: 2 },
    { name: 'Fin de Semana', description: 'Acceso solo sábados y domingos.', status: 'Inactivo', color: '#6c757d', priority: 3 }
  ];

  constructor(private fb: FormBuilder) {
    this.masterPlanForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      status: ['Activo', Validators.required],
      color: ['#f07c2e', Validators.required],
      priority: [10, Validators.required]
    });
  }

  ngOnInit(): void {
  }

  onSubmitMasterPlan() {
    if (this.masterPlanForm.valid) {
      console.log('Nuevo Plan Maestro:', this.masterPlanForm.value);
      // Here you would typically send the data to a service
      this.masterPlans.push(this.masterPlanForm.value);
      this.masterPlanForm.reset({
        status: 'Activo',
        color: '#f07c2e',
        priority: 10
      });
    }
  }
} 