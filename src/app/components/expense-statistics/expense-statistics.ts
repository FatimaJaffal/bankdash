import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import {Chart, ArcElement } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(ChartDataLabels);

interface ExpenseData {
  label: string;
  value: number;
  color: string;
}

@Component({
  selector: 'app-expense-statistics',
  imports: [],
  templateUrl: './expense-statistics.html',
  styleUrl: './expense-statistics.scss'
})
export class ExpenseStatistics implements AfterViewInit {
  data: ExpenseData[] = [
    { label: 'Entertainment', value: 30, color: '#343C6A' },
    { label: 'Bill Expense', value: 15, color: '#FC7900' },
    { label: 'Investment', value: 20, color: '#FF1493' },
    { label: 'Others', value: 35, color: '#396AFF' }
  ];

  @ViewChild('pieCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  private chart!: Chart;

  ngAfterViewInit() {
    this.drawPieChart();
  }

  private drawPieChart() {
    if (this.chart) {
      this.chart.destroy();
    }

    const data = this.data;
    if (!data.length) return;

    const ctx = this.canvasRef.nativeElement.getContext('2d');
    if (!ctx) return;

    this.chart = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: data.map(d => d.label),
        datasets: [{
          data: data.map(d => d.value),
          backgroundColor: data.map(d => d.color),
          pointRadius: 5,
          borderWidth: 6,
          borderColor: '#ffffff', 
        }]
      },
      options: {
        
        responsive: true,
        animation: false,
        plugins: {
          legend: {
            display: false,
          },
          datalabels: {
            color: '#fff',
            font: (context) => {
              const chartWidth = context.chart.width;
              const size = Math.max(Math.round(chartWidth / 20), 9);
              return {
                size: size,
                weight: 'bold'
              };
            },
            anchor: 'center',
            align: 'center',
            offset: 0,
            textAlign: 'center',
            clamp: true,
            formatter: (value, context) => {
              const dataset = context.chart.data.datasets[0].data as number[];
              const total = dataset.reduce((a, b) => a + (b || 0), 0);
              const percentage = Math.round(((value as number) / total) * 100);
              const labelIndex = context.dataIndex ?? 0;
              const labels = context.chart.data.labels ?? [];
              const label = labels[labelIndex] ?? '';
               return `${percentage}%\n${label}`;
            },
            rotation: context => {
              const chart = context.chart;
              const datasetIndex = context.datasetIndex;
              const dataIndex = context.dataIndex;
              const meta = chart.getDatasetMeta(datasetIndex);
              const arc = meta.data[dataIndex] as ArcElement;

              const start = arc.startAngle;
              const end = arc.endAngle;
              const angle = end - start;

              if (angle < Math.PI / 3) {
                let mid = (start + end) / 2;
                let deg = mid * (180 / Math.PI);
                if (deg > 90 && deg < 270) {
                  deg += 180;
                }
                return deg;
              }

              return 0;
            },
          }
        },
      },
      plugins: [ChartDataLabels]
    });
  }
}
