import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BciService } from '../../services/bci';

@Component({
  selector: 'app-prediction',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prediction.html',
  styleUrl: './prediction.css',
})
export class PredictionComponent {
  sampleIndex = 0;
  totalSamples = 45;

  prediction = '';
  actualLabel = '';
  isCorrect: boolean | null = null;

  loading = false;
  errorMessage = '';

  // Movement simulation
  movement = '';
  objectPosition = 50;

  constructor(private bciService: BciService) {}

  // Get AI prediction from backend
  runPrediction(): void {
    this.loading = true;
    this.errorMessage = '';

    this.prediction = '';
    this.actualLabel = '';
    this.isCorrect = null;

    this.movement = '';
    this.objectPosition = 50;

    this.bciService.getPrediction(this.sampleIndex).subscribe({
      next: (response) => {
        this.prediction = response.prediction;
        this.actualLabel = response.actual_label;
        this.isCorrect = response.is_correct;

        this.loading = false;
      },

      error: (error) => {
        this.errorMessage = error.error?.detail || 'Unable to get AI prediction.';

        this.loading = false;
      },
    });
  }

  // Change selected EEG sample
  changeSample(value: string): void {
    const index = Number(value);

    if (!Number.isInteger(index) || index < 0 || index >= this.totalSamples) {
      return;
    }

    this.sampleIndex = index;

    this.prediction = '';
    this.actualLabel = '';
    this.isCorrect = null;

    this.errorMessage = '';

    this.movement = '';
    this.objectPosition = 50;
  }

  // Simulate object movement
  simulateMovement(): void {
    if (!this.prediction) {
      return;
    }

    if (this.prediction === 'Left') {
      this.objectPosition = 15;
      this.movement = 'Moving Left';
    } else if (this.prediction === 'Right') {
      this.objectPosition = 85;
      this.movement = 'Moving Right';
    }
  }
}
