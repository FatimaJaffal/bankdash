import {
  Component,
  input,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
import { Chart, ChartConfiguration, registerables  } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(...registerables);

interface WeeklyData {
  day: string;
  deposit: number;
  withdraw: number;
}

@Component({
  selector: 'app-weekly-activity',
  standalone: true,
  imports: [],
  templateUrl: './weekly-activity.html',
  styleUrls: ['./weekly-activity.scss']
})
export class WeeklyActivity implements AfterViewInit, OnDestroy {
  data: WeeklyData[] = [
    { day: 'Sat', withdraw: 250, deposit: 400 },
    { day: 'Sun', withdraw: 150, deposit: 300 },
    { day: 'Mon', withdraw: 350, deposit: 250 },
    { day: 'Tue', withdraw: 400, deposit: 450 },
    { day: 'Wed', withdraw: 200, deposit: 150 },
    { day: 'Thu', withdraw: 300, deposit: 400 },
    { day: 'Fri', withdraw: 250, deposit: 350 }
  ];
  @ViewChild('chartCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private chart!: Chart;

  ngAfterViewInit() {
    this.drawChart();
  }

  ngOnDestroy() {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private drawChart() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chartData = this.data;

    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: chartData.map(d => d.day),
        datasets: [
          
          {
            label: 'Deposit',
            data: chartData.map(d => d.deposit),
            backgroundColor: '#1814F3',
            borderWidth: 0,
            borderRadius: {
              topLeft: 20,
              topRight: 20,
              bottomLeft: 20,
              bottomRight: 20
            },
            borderSkipped: false,
            maxBarThickness: 18,
            categoryPercentage: 0.4,
            barPercentage: 0.8
          },
          {
            label: 'Withdraw',
            data: chartData.map(d => d.withdraw),
            backgroundColor: '#16DBCC',
            borderWidth: 0,
            borderRadius: {
              topLeft: 20,
              topRight: 20,
              bottomLeft: 20,
              bottomRight: 20
            },
            borderSkipped: false,
            maxBarThickness: 18,
            categoryPercentage: 0.4,
            barPercentage: 0.8
          },
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
           datalabels: {
            display: false
          },
        },
        scales: {
          x: {
            offset: true,
            stacked: false,
            grid: {
              display: false
            },
            ticks: {
              color: '#718EBF',
              font: {
                family: 'Inter',
                size: 12
              }
            },
          },
          y: {
            border: {
              display: false
            },
            beginAtZero: true,
            grid: {
              color: '#F3F3F5',
              lineWidth: 1
            },
            ticks: {
              color: '#718EBF',
              stepSize: 100,
              font: {
                family: 'Inter',
                size: 12
              }
            }
          }
        },
        elements: {
          bar: {
            borderRadius: 40,
            borderSkipped: false,
          }
        }
      }
    };

    this.chart = new Chart(ctx, config);
  }
}
