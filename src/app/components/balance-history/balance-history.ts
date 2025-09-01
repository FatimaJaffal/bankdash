import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
  input
} from '@angular/core';
import {
  Chart,
  ChartConfiguration,
  registerables,
  ScriptableContext
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(ChartDataLabels);

interface BalanceData {
  month: string;
  value: number;
}

Chart.register(...registerables);

@Component({
  selector: 'app-balance-history',
  standalone: true,
  imports: [],
  templateUrl: './balance-history.html',
  styleUrls: ['./balance-history.scss']
})
export class BalanceHistory implements AfterViewInit, OnDestroy {
  data: BalanceData[] = [
    { month: 'Jul', value: 200 },
    { month: 'Aug', value: 300 },
    { month: 'Sep', value: 250 },
    { month: 'Oct', value: 750 },
    { month: 'Nov', value: 250 },
    { month: 'Dec', value: 700 },
    { month: 'Jan', value: 350 }
  ];

  @ViewChild('chartCanvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private chart: Chart<'line'> | undefined;

  ngAfterViewInit(): void {
    this.renderChart();
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }

  private renderChart(): void {
    const data = this.data;
    if (!data || data.length === 0) return;

    const labels = data.map(d => d.month);
    const values = data.map(d => d.value);

    const config: ChartConfiguration<'line'> = {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Balance',
            data: values,
            fill: true,
            borderColor: '#003CFF',
            backgroundColor: (ctx: ScriptableContext<'line'>) => {
              const chart = ctx.chart;
              const { ctx: canvasCtx, chartArea } = chart;
              if (!chartArea) return '#1814F3';
              const gradient = canvasCtx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
              gradient.addColorStop(0, 'rgba(0, 60, 255, 0.2)');
              gradient.addColorStop(1, 'rgba(0, 60, 255, 0.05)');
              return gradient;
            },
            tension: 0.45,
            pointRadius: 0,
            borderWidth: 3
          }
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
          }
        },
        layout: {
          padding: 0
        },
        scales: {
          x: {
            ticks: {
              padding: 5,
              color: '#718EBF',
              font: {
                size: 15
              }
            },
            grid: {
              color: '#DFE5EE',
              drawTicks: true,
            },
            border: {
              color: '#DFE5EE',
              dash: [4,4],
            }
          },
          y: {
            min: 0,
            max: 800,
            ticks: {
              padding: 5,
              stepSize: 200,
              color: '#718EBF',
              font: {
                size: 15
              },
              callback: value => value.toString()
            },
            grid: {
              color: '#DFE5EE',
              drawTicks: true,
            },
            border: {
              color: '#DFE5EE',
              dash: [4,4],
            }
          }
        }
      }
    };

    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (ctx) {
      this.chart = new Chart(ctx, config);
    }
  }
}
