import { Component, OnInit } from '@angular/core';
import { CalendarView, CalendarEvent } from 'angular-calendar';
import { startOfDay } from 'date-fns';

@Component({
  selector: 'app-classes',
  templateUrl: './classes.component.html',
  styleUrls: ['./classes.component.css']
})
export class ClassesComponent implements OnInit {

  view: CalendarView = CalendarView.Month;
  public CalendarView = CalendarView;
  viewDate: Date = new Date();

  events: CalendarEvent[] = [
    {
      start: startOfDay(new Date()),
      title: 'Clase de prueba',
    }
  ];


  constructor() { }

  ngOnInit(): void {
  }

  setView(view: CalendarView) {
    this.view = view;
  }

  // Cambia la vista a 'día' cuando se hace clic en una fecha del mes
  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    console.log('Día clickeado:', date);
    this.viewDate = date;
    this.view = CalendarView.Day;
  }

}
