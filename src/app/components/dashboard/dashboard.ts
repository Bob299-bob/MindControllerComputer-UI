import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BciService } from '../../services/bci';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  backendStatus = 'Checking...';
  modelTrained = false;
  hardwareConnected = false;

  loading = true;
  errorMessage = '';

  constructor(private bciService: BciService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    this.errorMessage = '';

    this.bciService.getStatus().subscribe({
      next: (response) => {
        this.backendStatus = response.status;
        this.modelTrained = response.model_trained;
        this.hardwareConnected = response.hardware_connected;
        this.loading = false;
      },
      error: () => {
        this.backendStatus = 'Not Connected';
        this.modelTrained = false;
        this.hardwareConnected = false;
        this.errorMessage =
          'Unable to connect to backend. Please check whether FastAPI is running.';
        this.loading = false;
      },
    });
  }
}
