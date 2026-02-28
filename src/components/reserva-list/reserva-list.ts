import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservaService } from '../../service/reserva.service'; // Ajusta la ruta correcta
import { ReservaResponse } from '../../models/reserva.model'; // Ajusta la ruta correcta


@Component({
  selector: 'app-reserva-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reserva-list.component.html',
  styleUrls: ['./reserva-list.component.css']
})
export class ReservaListComponent implements OnInit {
  
  private readonly reservaService = inject(ReservaService);
  private readonly cdr = inject(ChangeDetectorRef);
  
  // Aquí guardaremos las reservas que lleguen del backend
  reservas: ReservaResponse[] = [];

  ngOnInit(): void {
    this.cargarReservas();
  }

  cargarReservas(): void {
    this.reservaService.getReservas().subscribe({
      next: (data) => {
        console.log('Datos que llegaron del backend:', data);
        this.reservas = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error al cargar las reservas:', err);
      }
    });
  }

  cancelarReserva(id: number): void {
    // Pequeña confirmación antes de llamar al backend
    if (confirm('¿Estás seguro de que deseas cancelar esta reserva?')) {
      this.reservaService.cancelReserva(id).subscribe({
        next: () => {
          alert('Reserva cancelada exitosamente.');
          this.cargarReservas(); // Recargamos la tabla para ver el cambio de estado
        },
        error: (err) => {
          console.error('Error al cancelar:', err);
          alert('Hubo un error al intentar cancelar la reserva.');
        }
      });
    }
  }
}