import { inject, Injectable } from "@angular/core";
import { environment } from "../environment/environment";
import { Observable } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { ReservaRequest, ReservaResponse } from '../models/reserva.model'; // Ajusta la ruta a tus interfaces

@Injectable({
  providedIn: 'root'
})
export class ReservaService {
  
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/reservas`;

  /**
   * GET /reservas
   * Obtiene la lista de todas las reservas
   */
  getReservas(): Observable<ReservaResponse[]> {
    // Corregimos el tipo genérico aquí:
    return this.http.get<ReservaResponse[]>(this.apiUrl);
  }

  /**
   * POST /reservas
   * Envía los datos para crear una nueva reserva
   */
  createReserva(reserva: ReservaRequest): Observable<ReservaResponse> {
    return this.http.post<ReservaResponse>(this.apiUrl, reserva);
  }

  /**
   * DELETE /reservas/{id}
   * Cancela una reserva existente usando su ID
   */
  cancelReserva(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

}