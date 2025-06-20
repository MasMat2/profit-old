import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  selectedPeriod: 'mes' | 'semana' | 'año' = 'mes';

  // 1. Gráfico de Dona (Audiencia por Género)
  public doughnutChartData: ChartData<'doughnut'> = {
    datasets: [
      { 
        data: [ 60, 40 ],
        backgroundColor: ['#6366F1', '#34D399'],
        borderWidth: 0,
        borderRadius: 8,
        spacing: 5
      }
    ]
  };
  public doughnutChartType: ChartType = 'doughnut';
  public doughnutChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    }
  };

  // 2. Ranking Global (Datos)
  public globalRankData = [
    { country: 'United States', value: 680982, percentage: 44, color: '#6366F1' },
    { country: 'Australia', value: 234124, percentage: 28, color: '#6366F1' },
    { country: 'Germany', value: 178825, percentage: 20, color: '#6366F1' },
    { country: 'Ukraine', value: 140759, percentage: 15, color: '#6366F1' }
  ];

  // 3. Visitas por Dispositivo (Datos + Gráficos de Barras)
  public totalVisits = '1,772,480';

  // Opciones comunes para los mini gráficos de barras
  private miniBarChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { display: false },
      y: { display: false }
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    }
  };

  public webVisitsData: ChartData<'bar'> = {
    labels: [''],
    datasets: [{ data: [44], backgroundColor: '#6366F1', borderRadius: 4 }]
  };
  public mobileVisitsData: ChartData<'bar'> = {
    labels: [''],
    datasets: [{ data: [36], backgroundColor: '#FB923C', borderRadius: 4 }]
  };
  public tabletVisitsData: ChartData<'bar'> = {
    labels: [''],
    datasets: [{ data: [20], backgroundColor: '#A5B4FC', borderRadius: 4 }]
  };
  public barChartOptions = this.miniBarChartOptions;
  public barChartType: ChartType = 'bar';

  constructor() {}

  ngOnInit(): void {
    // Inicializa con los datos del mes por defecto
    this.changePeriod('mes');
  }

  changePeriod(period: 'mes' | 'semana' | 'año') {
    this.selectedPeriod = period;
    // Aquí, en una aplicación real, llamarías a un servicio para obtener los nuevos datos.
    // Por ahora, simularemos el cambio con datos de ejemplo.
    switch (period) {
      case 'semana':
        this.totalVisits = '450,123';
        this.globalRankData = [
          { country: 'Canada', value: 150321, percentage: 55, color: '#6366F1' },
          { country: 'United States', value: 80456, percentage: 25, color: '#6366F1' }
        ];
        this.doughnutChartData = this.createDoughnutData([70, 30]);
        break;
      case 'año':
        this.totalVisits = '21,543,991';
        this.globalRankData = [
            { country: 'United States', value: 9876543, percentage: 48, color: '#6366F1' },
            { country: 'China', value: 4321987, percentage: 25, color: '#6366F1' },
            { country: 'India', value: 2109876, percentage: 15, color: '#6366F1' }
        ];
        this.doughnutChartData = this.createDoughnutData([55, 45]);
        break;
      case 'mes':
      default:
        this.totalVisits = '1,772,480';
        this.globalRankData = [
          { country: 'United States', value: 680982, percentage: 44, color: '#6366F1' },
          { country: 'Australia', value: 234124, percentage: 28, color: '#6366F1' },
          { country: 'Germany', value: 178825, percentage: 20, color: '#6366F1' },
          { country: 'Ukraine', value: 140759, percentage: 15, color: '#6366F1' }
        ];
        this.doughnutChartData = this.createDoughnutData([60, 40]);
        break;
    }
    this.updateCharts();
  }

  private createDoughnutData(data: number[]): ChartData<'doughnut'> {
    return {
      datasets: [{ 
        data: data,
        backgroundColor: ['#6366F1', '#34D399'],
        borderWidth: 0,
        borderRadius: 8,
        spacing: 5
      }]
    };
  }

  exportData() {
    console.log('Exportando datos del período:', this.selectedPeriod);
    // En una implementación real, aquí se generaría un archivo (CSV, PDF, etc.)
    // con los datos de 'audienceData', 'rankData' y 'deviceData'.
    alert('Función de exportar llamada. Revisa la consola del navegador para más detalles.');
  }

  updateCharts() {
    // Simula la carga de nuevos datos.
    // ... existing code ...
  }
} 