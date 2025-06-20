import { Component } from '@angular/core';

// Reutilizamos las interfaces para mantener consistencia
interface Categoria {
  id: number;
  name: string;
}
interface Clase {
  id: number;
  categoryId: number;
  name: string;
  description: string;
  duration: number; // en minutos
  price: number;
  dayOfWeek: string;
  time: string;
}

@Component({
  selector: 'app-classes-management',
  templateUrl: './classes-management.component.html',
  styleUrls: ['./classes-management.component.css']
})
export class ClassesManagementComponent {
  isSyncing = false;

  // Estos datos en una app real vendrían de un servicio compartido
  existingCategories: Categoria[] = [
    { id: 1, name: 'Acceso General' },
    { id: 2, name: 'Clases de Yoga' },
    { id: 3, name: 'Entrenamiento Personalizado' },
    { id: 4, name: 'Spinning' },
    { id: 5, name: 'Pilates' }
  ];

  existingClases: Clase[] = [
    { id: 201, categoryId: 2, name: 'Yoga para principiantes', description: 'Introduce los fundamentos del Hatha Yoga.', duration: 60, price: 120, dayOfWeek: 'Lunes', time: '19:00' },
    { id: 202, categoryId: 2, name: 'Vinyasa Flow', description: 'Clase dinámica y fluida para todos los niveles.', duration: 75, price: 150, dayOfWeek: 'Miércoles', time: '19:00' },
    { id: 203, categoryId: 4, name: 'Spinning de Resistencia', description: 'Enfocado en la fuerza y la resistencia.', duration: 50, price: 100, dayOfWeek: 'Martes', time: '18:00' },
    { id: 204, categoryId: 5, name: 'Pilates Mat', description: 'Fortalece tu core desde el suelo.', duration: 60, price: 120, dayOfWeek: 'Jueves', time: '08:00' },
  ];
  
  newClase: Partial<Clase> = { categoryId: undefined, name: '', description: '', duration: 50, price: 100, dayOfWeek: 'Lunes', time: '09:00' };

  daysOfWeek = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  saveClase() {
    if (!this.newClase.categoryId || !this.newClase.name || !this.newClase.price) {
      console.error("Faltan datos para guardar la clase.");
      return;
    }
    this.existingClases.push({
      id: this.existingClases.length + 201,
      ...this.newClase
    } as Clase);
    this.newClase = { categoryId: undefined, name: '', description: '', duration: 50, price: 100, dayOfWeek: 'Lunes', time: '09:00' };
  }

  getCategoryName(categoryId: number): string {
    const category = this.existingCategories.find(c => c.id === categoryId);
    return category ? category.name : 'Sin categoría';
  }

  syncWithApp() {
    console.log('Iniciando sincronización con la app...');
    console.log('Datos a enviar:', this.existingClases);
    this.isSyncing = true;

    setTimeout(() => {
      this.isSyncing = false;
      console.log('Sincronización completada con éxito.');
    }, 2000);
  }
} 