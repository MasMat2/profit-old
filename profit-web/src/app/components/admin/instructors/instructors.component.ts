import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-instructors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './instructors.component.html',
  styleUrls: ['./instructors.component.scss']
})
export class InstructorsComponent implements OnInit {
  
  // Instructor Form - for creating/editing instructors
  instructorForm = {
    id: 0,
    name: '',
    phone: '',
    email: '',
    specialty: '',
    certifications: '',
    experience: '',
    active: true,
    hireDate: new Date().toISOString().split('T')[0],
    salary: 0,
    schedule: '',
    comments: ''
  };

  // Instructor List - displays all instructors
  instructors: any[] = [
    {
      id: 1,
      name: 'JESUS MORENO',
      phone: '555-0123',
      email: 'jesus.moreno@gym.com',
      specialty: 'ENTRENAMIENTO FUNCIONAL',
      certifications: 'NASM, ACE',
      experience: '5 años',
      active: true,
      hireDate: '2019-03-15',
      salary: 15000,
      schedule: 'L-V 6:00-14:00',
      comments: 'Instructor principal'
    },
    {
      id: 2,
      name: 'MARIA RODRIGUEZ',
      phone: '555-0124',
      email: 'maria.rodriguez@gym.com',
      specialty: 'YOGA Y PILATES',
      certifications: 'RYT-200, PMA',
      experience: '3 años',
      active: true,
      hireDate: '2021-01-10',
      salary: 12000,
      schedule: 'L-V 16:00-20:00',
      comments: 'Especialista en clases grupales'
    }
  ];

  // Specialties available for selection
  specialties = [
    'ENTRENAMIENTO FUNCIONAL',
    'YOGA Y PILATES',
    'CROSSFIT',
    'SPINNING',
    'AQUA AEROBICOS',
    'ZUMBA',
    'BOXEO',
    'POWERLIFTING',
    'REHABILITACION',
    'NUTRICION DEPORTIVA'
  ];

  // Selected instructor for editing
  selectedInstructor: any = null;
  isEditing: boolean = false;

  constructor() { }

  ngOnInit(): void {
    // Initialize component
  }

  addInstructor(): void {
    if (this.instructorForm.name && this.instructorForm.specialty) {
      const newInstructor = {
        id: this.instructors.length + 1,
        name: this.instructorForm.name.toUpperCase(),
        phone: this.instructorForm.phone,
        email: this.instructorForm.email,
        specialty: this.instructorForm.specialty,
        certifications: this.instructorForm.certifications,
        experience: this.instructorForm.experience,
        active: this.instructorForm.active,
        hireDate: this.instructorForm.hireDate,
        salary: this.instructorForm.salary,
        schedule: this.instructorForm.schedule,
        comments: this.instructorForm.comments
      };

      if (this.isEditing && this.selectedInstructor) {
        // Update existing instructor
        const index = this.instructors.findIndex(i => i.id === this.selectedInstructor.id);
        if (index > -1) {
          this.instructors[index] = { ...newInstructor, id: this.selectedInstructor.id };
        }
        this.isEditing = false;
        this.selectedInstructor = null;
      } else {
        // Add new instructor
        this.instructors.push(newInstructor);
      }

      this.clearForm();
    }
  }

  editInstructor(instructor: any): void {
    this.instructorForm = {
      id: instructor.id,
      name: instructor.name,
      phone: instructor.phone,
      email: instructor.email,
      specialty: instructor.specialty,
      certifications: instructor.certifications,
      experience: instructor.experience,
      active: instructor.active,
      hireDate: instructor.hireDate,
      salary: instructor.salary,
      schedule: instructor.schedule,
      comments: instructor.comments
    };
    this.selectedInstructor = instructor;
    this.isEditing = true;
  }

  removeInstructor(instructorId: number): void {
    if (confirm('¿Está seguro de que desea eliminar este instructor?')) {
      this.instructors = this.instructors.filter(i => i.id !== instructorId);
    }
  }

  toggleInstructorStatus(instructor: any): void {
    instructor.active = !instructor.active;
  }

  clearForm(): void {
    this.instructorForm = {
      id: 0,
      name: '',
      phone: '',
      email: '',
      specialty: '',
      certifications: '',
      experience: '',
      active: true,
      hireDate: new Date().toISOString().split('T')[0],
      salary: 0,
      schedule: '',
      comments: ''
    };
    this.isEditing = false;
    this.selectedInstructor = null;
  }

  selectInstructor(instructor: any): void {
    // Deselect all instructors first
    this.instructors.forEach(i => i.selected = false);
    // Select the clicked instructor
    instructor.selected = true;
  }

  exportInstructors(): void {
    console.log('Exporting instructors data:', this.instructors);
    // TODO: Implement export functionality
  }

  // Getter methods for template statistics
  get totalInstructors(): number {
    return this.instructors.length;
  }

  get activeInstructors(): number {
    return this.instructors.filter(instructor => instructor.active).length;
  }

  get inactiveInstructors(): number {
    return this.instructors.filter(instructor => !instructor.active).length;
  }
} 