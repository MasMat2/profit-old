import { Component, OnInit } from '@angular/core';
import { CalendarEvent, CalendarView } from 'angular-calendar';
import { startOfDay, addDays, parse } from 'date-fns';

interface Categoria {
  id: number;
  name: string;
  color: string;
}
interface Clase {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  instructor: string;
  duration: number;
  price: number;
  dayOfWeek: string;
  time: string;
}

@Component({
  selector: 'app-classes-management',
  templateUrl: './classes-management.component.html',
  styleUrls: ['./classes-management.component.css']
})
export class ClassesManagementComponent implements OnInit {
  isModalOpen = false;
  isEditing = false;
  
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  viewDate: Date = new Date();
  events: CalendarEvent[] = [];
  
  weekDaysMap: { [key: string]: number } = { 'Domingo': 0, 'Lunes': 1, 'Martes': 2, 'Miércoles': 3, 'Jueves': 4, 'Viernes': 5, 'Sábado': 6 };
  weekDayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  existingCategories: Categoria[] = [
    { id: 1, name: 'Acceso General', color: '#5DADE2' },
    { id: 2, name: 'Clases de Yoga', color: '#58D68D' },
    { id: 3, name: 'Entrenamiento Personalizado', color: '#F5B041' },
    { id: 4, name: 'Spinning', color: '#F1948A' },
    { id: 5, name: 'Pilates', color: '#BB8FCE' }
  ];
  existingClases: Clase[] = [
    { id: 201, categoryId: 2, name: 'Yoga para principiantes', description: 'Introduce los fundamentos del Hatha Yoga.', instructor: 'Ana Vidal', duration: 60, price: 120, dayOfWeek: 'Lunes', time: '19:00' },
    { id: 202, categoryId: 2, name: 'Vinyasa Flow', description: 'Clase dinámica y fluida para todos los niveles.', instructor: 'Carlos Ruiz', duration: 75, price: 150, dayOfWeek: 'Miércoles', time: '19:00' },
    { id: 203, categoryId: 4, name: 'Spinning de Resistencia', description: 'Enfocado en la fuerza y la resistencia.', instructor: 'Laura Gómez', duration: 50, price: 100, dayOfWeek: 'Martes', time: '18:00' },
    { id: 204, categoryId: 5, name: 'Pilates Mat', description: 'Fortalece tu core desde el suelo.', instructor: 'Ana Vidal', duration: 60, price: 120, dayOfWeek: 'Jueves', time: '08:00' },
    { id: 205, categoryId: 4, name: 'Spinning Rítmico', description: 'Pedalea al ritmo de la música.', instructor: 'Javier Soto', duration: 50, price: 100, dayOfWeek: 'Lunes', time: '09:00' },
  ];
  
  newClase: Partial<Clase> = {};

  ngOnInit() {
    this.resetForm();
    this.loadEvents();
  }

  loadEvents() {
    this.events = [];
    const today = startOfDay(new Date());
    this.existingClases.forEach(clase => {
      const dayIndex = this.weekDaysMap[clase.dayOfWeek];
      const category = this.existingCategories.find(c => c.id === clase.categoryId);
      
      // Crear eventos para las próximas 4 semanas como ejemplo
      for (let i = 0; i < 4; i++) {
        let eventDate = addDays(today, (dayIndex - today.getDay() + 7) % 7 + (i * 7));
        const [hour, minute] = clase.time.split(':').map(Number);
        eventDate.setHours(hour, minute);

        this.events.push({
          start: eventDate,
          title: `${clase.time} - ${clase.name}`,
          color: { primary: category?.color || '#a1a1a1', secondary: '#D4E6F1' },
          meta: {
            claseId: clase.id
          }
        });
      }
    });
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    console.log('Day clicked', date, events);
    // Podríamos cambiar a la vista de día o mostrar un resumen
  }

  handleEvent(action: string, event: CalendarEvent): void {
    const claseId = event.meta.claseId;
    const clase = this.existingClases.find(c => c.id === claseId);
    if (clase) {
      this.editClass(clase);
    }
  }
  
  openAddClassModal() {
    this.isEditing = false;
    this.resetForm();
    this.isModalOpen = true;
  }

  editClass(clase: Clase) {
    this.isEditing = true;
    this.newClase = structuredClone(clase);
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.isEditing = false;
  }
  
  resetForm() {
    this.newClase = { 
      categoryId: undefined, 
      name: '', 
      description: '', 
      instructor: '',
      duration: 60, 
      price: 100, 
      dayOfWeek: 'Lunes', 
      time: '09:00' 
    };
  }

  saveClase() {
    if (!this.newClase.categoryId || !this.newClase.name || !this.newClase.price) {
      console.error("Faltan datos para guardar la clase.");
      return;
    }

    if (this.isEditing) {
      const index = this.existingClases.findIndex(c => c.id === this.newClase.id);
      if (index > -1) {
        this.existingClases[index] = this.newClase as Clase;
      }
    } else {
      this.existingClases.push({
        id: Math.max(0, ...this.existingClases.map(c => c.id)) + 1,
        ...this.newClase
      } as Clase);
    }
    
    this.loadEvents();
    this.closeModal();
  }

  getCategoryName(categoryId: number): string {
    const category = this.existingCategories.find(c => c.id === categoryId);
    return category ? category.name : 'Sin categoría';
  }
}
