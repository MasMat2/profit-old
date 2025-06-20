import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  template: `<canvas id="myChart"></canvas>`
})
export class DashboardComponent implements AfterViewInit {
  ngAfterViewInit() {
    new Chart('myChart', {
      type: 'bar',
      data: {
        labels: ['Enero', 'Febrero', 'Marzo', 'Abril'],
        datasets: [{
          label: 'Ventas',
          data: [12, 19, 3, 5],
          backgroundColor: '#1976d2'
        }]
      }
    });
  }
} 