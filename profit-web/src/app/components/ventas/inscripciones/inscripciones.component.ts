import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inscripciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inscripciones.component.html',
  styleUrls: ['./inscripciones.component.scss']
})
export class InscripcionesComponent implements OnInit {
  
  // Member Information
  member = {
    id: 0,
    name: '',
    phone: '',
    email: '',
    gender: 'masculino',
    address: '',
    birthDate: '',
    comments: '',
    paymentDate: new Date().toISOString().split('T')[0]
  };

  // Class Form - for creating new classes
  classForm = {
    className: '',
    schedule: '',
    startTime: '',
    endTime: '',
    days: '',
    paymentType: 'mensual',
    basePrice: 0,
    discount: 0,
    enrollmentFee: 0,
    chargeEnrollment: false
  };

  // Payment Options
  paymentTypes = [
    { id: 'visita', label: 'VISITA', multiplier: 0.1 },
    { id: 'semanal', label: 'SEMANAL', multiplier: 0.3 },
    { id: 'quincenal', label: 'QUINCENAL', multiplier: 0.5 },
    { id: 'mensual', label: 'MENSUAL', multiplier: 1 },
    { id: 'trimestral', label: 'TRIMESTRAL', multiplier: 2.7 },
    { id: 'semestral', label: 'SEMESTRAL', multiplier: 5 },
    { id: 'anual', label: 'ANUAL', multiplier: 10 }
  ];

  // Configured Classes - displays submitted classes
  configuredClasses: any[] = [
    {
      id: 1,
      className: 'ENTRADA GENERAL',
      schedule: 'HORARIO LIBRE',
      startTime: '06:00',
      endTime: '22:00',
      days: 'L,M,Mi,J,V,S',
      paymentType: 'mensual',
      price: 500,
      instructor: 'JESUS MORENO',
      members: 0,
      selected: false
    }
  ];

  constructor() { }

  ngOnInit(): void {
    this.updateFormPrice();
  }

  updateFormPrice(): void {
    const selectedPayment = this.paymentTypes.find(p => p.id === this.classForm.paymentType);
    if (selectedPayment && this.classForm.basePrice > 0) {
      const calculatedPrice = this.classForm.basePrice * selectedPayment.multiplier;
      // You can store this calculated price if needed
    }
  }

  addClassSchedule(): void {
    if (this.classForm.className && this.classForm.basePrice > 0) {
      const selectedPayment = this.paymentTypes.find(p => p.id === this.classForm.paymentType);
      const finalPrice = this.classForm.basePrice * (selectedPayment?.multiplier || 1);
      
      const newClass = {
        id: this.configuredClasses.length + 1,
        className: this.classForm.className,
        schedule: this.classForm.schedule,
        startTime: this.classForm.startTime,
        endTime: this.classForm.endTime,
        days: this.classForm.days,
        paymentType: this.classForm.paymentType,
        price: finalPrice,
        instructor: '', // Can be added later
        members: 0,
        selected: false
      };

      this.configuredClasses.push(newClass);
      this.clearForm();
    }
  }

  clearForm(): void {
    this.classForm = {
      className: '',
      schedule: '',
      startTime: '',
      endTime: '',
      days: '',
      paymentType: 'mensual',
      basePrice: 0,
      discount: 0,
      enrollmentFee: 0,
      chargeEnrollment: false
    };
  }

  selectClass(classItem: any): void {
    this.configuredClasses.forEach(c => c.selected = false);
    classItem.selected = true;
  }

  removeClass(classId: number): void {
    this.configuredClasses = this.configuredClasses.filter(c => c.id !== classId);
  }

  saveMember(): void {
    console.log('Saving member:', this.member);
    console.log('Configured classes:', this.configuredClasses);
    // TODO: Implement actual save logic
  }

  takeMemberPhoto(): void {
    console.log('Taking member photo...');
    // TODO: Implement photo capture
  }
} 