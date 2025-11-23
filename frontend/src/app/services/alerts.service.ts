import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AlertsService {
  private readonly baseUrl = 'http://localhost:3000/alerts';

  constructor(private http: HttpClient) {}

  notifyHighExpenses(email: string, totalReceitas: number, totalDespesas: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/high-expenses`, {
      email,
      totalReceitas,
      totalDespesas,
    });
  }

  notifyHighProfit(email: string, totalReceitas: number, lucro: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/high-profit`, {
      email,
      totalReceitas,
      lucro,
    });
  }
}
