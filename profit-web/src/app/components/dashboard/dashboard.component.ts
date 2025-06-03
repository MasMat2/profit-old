import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  stats = [
    {
      title: 'Miembros Activos',
      value: '1,245',
      icon: '👥',
      change: '+12%',
      color: 'blue'
    },
    {
      title: 'Ingresos del Mes',
      value: '$45,230',
      icon: '💰',
      change: '+8%',
      color: 'green'
    },
    {
      title: 'Sesiones Hoy',
      value: '89',
      icon: '🏋️',
      change: '+15%',
      color: 'purple'
    },
    {
      title: 'Citas Rehabilitación',
      value: '23',
      icon: '⚕️',
      change: '+5%',
      color: 'red'
    }
  ];

  recentActivities = [
    {
      type: 'member',
      message: 'Nuevo miembro registrado: María García',
      time: '2 min ago',
      icon: '👤'
    },
    {
      type: 'payment',
      message: 'Pago recibido: Membresía Anual - $2,400',
      time: '15 min ago',
      icon: '💳'
    },
    {
      type: 'appointment',
      message: 'Cita agendada: Rehabilitación - Dr. Martínez',
      time: '30 min ago',
      icon: '📅'
    },
    {
      type: 'nutrition',
      message: 'Plan nutricional actualizado: Juan Pérez',
      time: '1 hora ago',
      icon: '🥗'
    },
    {
      type: 'training',
      message: 'Sesión de entrenamiento completada: Ana López',
      time: '2 horas ago',
      icon: '💪'
    }
  ];

  todayHighlights = {
    activeMembers: 145,
    scheduleCompliance: '92%',
    revenueToday: '$1,250',
    satisfactionScore: '4.8/5'
  };
} 