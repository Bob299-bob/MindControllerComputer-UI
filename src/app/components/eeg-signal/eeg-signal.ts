import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';

import { CommonModule } from '@angular/common';
import { BciService } from '../../services/bci';

import { Chart, ChartConfiguration, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-eeg-signal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './eeg-signal.html',
  styleUrl: './eeg-signal.css',
})
export class EegSignalComponent implements OnInit, OnDestroy {
  @ViewChild('eegCanvas')
  eegCanvas!: ElementRef<HTMLCanvasElement>;

  chart: Chart | undefined;

  loading = false;
  errorMessage = '';

  sampleIndex = 0;
  totalSamples = 45;

  constructor(private bciService: BciService) {}

  ngOnInit(): void {
    this.loadSignals();
  }

  loadSignals(): void {
    this.loading = true;
    this.errorMessage = '';

    this.bciService.getSignals(this.sampleIndex).subscribe({
      next: (response) => {
        this.loading = false;

        setTimeout(() => {
          this.createChart(response);
        });
      },

      error: () => {
        this.loading = false;
        this.errorMessage = 'Unable to load EEG signals.';
      },
    });
  }

  createChart(response: any): void {
    if (this.chart) {
      this.chart.destroy();
    }

    const configuration: ChartConfiguration = {
      type: 'line',

      data: {
        labels: response.times,

        datasets: response.channels.map((channel: string, index: number) => {
          const lineColors = ['#245b8f', '#36845b', '#bd8535'];

          return {
            label: channel,
            data: response.signals[index],
            borderColor: lineColors[index],
            borderWidth: 1.5,
            pointRadius: 0,
            fill: false,
            tension: 0.1,
          };
        }),
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        interaction: {
          intersect: false,
          mode: 'index',
        },

        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'EEG Signal Waveforms',
          },
        },

        scales: {
          x: {
            title: {
              display: true,
              text: 'Time (seconds)',
            },
          },

          y: {
            title: {
              display: true,
              text: 'Amplitude (Volts)',
            },
          },
        },
      },
    };

    this.chart = new Chart(this.eegCanvas.nativeElement, configuration);
  }

  changeSample(value: string): void {
    const index = Number(value);

    if (!Number.isInteger(index) || index < 0 || index >= this.totalSamples) {
      return;
    }

    this.sampleIndex = index;
    this.loadSignals();
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
