import { Component, OnInit, OnDestroy } from '@angular/core';

interface AccessEvent {
  id: number;
  time: Date;
  photoUrl: string;
  clientName: string;
  status: 'granted' | 'denied';
  reason?: string;
}

@Component({
  selector: 'app-access-monitor',
  templateUrl: './access-monitor.component.html',
  styleUrls: ['./access-monitor.component.css']
})
export class AccessMonitorComponent implements OnInit, OnDestroy {
  
  accessLog: AccessEvent[] = [];
  private simulationInterval: any;

  private sampleData = [
    { name: 'Ana Torres', gender: 'female' },
    { name: 'Luis Vega', gender: 'male' },
    { name: 'Sofía Reyes', gender: 'female' },
    { name: 'Carlos Mendoza', gender: 'male' },
    { name: 'Laura Gómez', gender: 'female' },
    { name: 'Usuario Desconocido', gender: 'unknown' }
  ];

  constructor() { }

  ngOnInit(): void {
    this.startSimulation();
  }

  ngOnDestroy(): void {
    clearInterval(this.simulationInterval);
  }

  startSimulation(): void {
    this.simulationInterval = setInterval(() => {
      this.generateEvent();
    }, 3000); // Reducimos el intervalo a 3 segundos
  }

  generateEvent(): void {
    const randomId = Math.floor(Math.random() * this.sampleData.length);
    const person = this.sampleData[randomId];
    const isGranted = Math.random() > 0.2 && person.gender !== 'unknown';
    
    let photoUrl = 'assets/user-photos/user-unknown.jpg';
    if (person.gender === 'male') {
      photoUrl = 'assets/user-photos/avicii.jpg';
    } else if (person.gender === 'female') {
      photoUrl = 'assets/user-photos/mujer.jpg';
    }

    const newEvent: AccessEvent = {
      id: this.accessLog.length + 1,
      time: new Date(),
      photoUrl: photoUrl,
      clientName: person.name,
      status: isGranted ? 'granted' : 'denied',
      reason: isGranted ? 'Membresía Activa' : (person.gender === 'unknown' ? 'Rostro no reconocido' : 'Membresía Vencida')
    };

    this.accessLog.unshift(newEvent);

    if (this.accessLog.length > 20) {
      this.accessLog.pop();
    }
  }

  trackEventById(index: number, event: AccessEvent): number {
    return event.id;
  }
} 