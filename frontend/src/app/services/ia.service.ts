import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface PerguntarResponse {
  resposta: string;
}

@Injectable({ providedIn: 'root' })
export class IaService {
  private readonly baseUrl = 'http://localhost:3000/ia';

  constructor(private http: HttpClient) {}

  perguntar(pergunta: string): Observable<PerguntarResponse> {
    return this.http.post<PerguntarResponse>(`${this.baseUrl}/perguntar`, { pergunta });
  }
}
