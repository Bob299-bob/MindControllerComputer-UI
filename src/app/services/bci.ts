import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BciService {
  private apiUrl = 'https://mind-controlled-computer-api.onrender.com';

  constructor(private http: HttpClient) {}

  // Check backend status
  getStatus(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/status`);
  }

  // Get EEG signal data
  getSignals(sampleIndex: number = 0): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/signals/sample?sample_index=${sampleIndex}`);
  }

  // Get AI prediction
  getPrediction(sampleIndex: number = 0): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/predict-demo?sample_index=${sampleIndex}`);
  }
}
