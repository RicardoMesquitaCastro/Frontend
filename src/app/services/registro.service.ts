import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from './auth.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class RegistroService {
  private baseUrl = 'http://localhost:3000/registros';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private getAuthHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.auth.getToken()}`,
      }),
    };
  }

  cadastrarPropriedade(dados: any): Observable<any> {
  return this.http.post('/api/propriedades', dados);
}

enviarParametros(parametros: any): Observable<any> {
  return this.http.post('/api/parametros', parametros, this.getAuthHeaders());
}

  enviarRegistro(registro: any) {
    return this.http.post(this.baseUrl, registro, this.getAuthHeaders());
  }

  listarRegistros() {
    return this.http.get(this.baseUrl, this.getAuthHeaders());
  }
}
