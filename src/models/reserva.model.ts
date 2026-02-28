// reserva.model.ts

export interface ReservaRequest {
  customerName: string;
  date: string;      // En formato 'YYYY-MM-DD'
  time: string;      // En formato 'HH:mm' o 'HH:mm:ss'
  service: string;
}

export interface ReservaResponse {
  id: number;
  customerName: string;
  date: string;
  time: string;
  service: string;
  status: 'PENDING' | 'ACTIVE' | 'CANCELLED' | 'COMPLETED';
}