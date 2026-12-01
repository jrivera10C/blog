import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({ providedIn: 'root' })
export class PrestamosService {
  private apiUrl = 'https://localhost:7001/api/prestamos';
  constructor(private http: HttpClient) {}
  listar() { return this.http.get(this.apiUrl); }
}
