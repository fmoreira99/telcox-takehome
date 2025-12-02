import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { ConsumptionService } from '../services/consumption.service';
import { ConsumptionModel } from '../../../shared/models/consumption.model';
import { CustomerInfoModel } from '../../../shared/models/customer-info.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-consumption-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './consumption-dashboard.html',
  styleUrls: ['./consumption-dashboard.scss'],
})
export class ConsumptionDashboard implements OnInit {

  loading = true;
  error: string | null = null;

  saldo = 0;
  data: ConsumptionModel | null = null;

  datosPerc = 0;
  minutosPerc = 0;

  constructor(
    private consumptionService: ConsumptionService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.error = null;

    const cliente$ = this.consumptionService.getCustomerInfo()
      .pipe(
        catchError(() => {
          this.setError('No se pudo cargar la informacion del cliente.');
          return of(null);
        })
      );
    const consumo$ = this.consumptionService.getConsumption()
      .pipe(
        catchError(() => {
          this.setError('No se pudo cargar el consumo. Intenta nuevamente.');
          return of(null);
        })
      );

    forkJoin([cliente$, consumo$])
      .pipe(finalize(() => this.loading = false))
      .subscribe(([cliente, consumo]) => {
        const validationError = this.validateCustomer(cliente) || this.validateConsumption(consumo);
        if (validationError) {
          this.setError(validationError);
          return;
        }

        const safeCliente = cliente as CustomerInfoModel;
        const safeConsumo = consumo as ConsumptionModel;

        this.saldo = safeCliente.saldo ?? 0;
        this.data = safeConsumo;

        this.datosPerc = this.clampPercent(
          (safeConsumo.datosConsumidos / safeConsumo.datosPlan) * 100
        );

        this.minutosPerc = this.clampPercent(
          (safeConsumo.minutosConsumidos / safeConsumo.minutosPlan) * 100
        );
        this.toast.success('Consumo actualizado');
      });
  }

  retry() {
    this.loadData();
  }

  calcOffset(percentage: number): number {
    const radius = 84;
    const circumference = 2 * Math.PI * radius;
    return circumference - (percentage / 100) * circumference;
  }

  private clampPercent(value: number): number {
    if (!isFinite(value)) {
      return 0;
    }
    return Math.min(100, Math.max(0, Math.round(value)));
  }

  private setError(message: string) {
    const isSame = this.error === message;
    this.error = message;
    this.data = null;
    if (!isSame) {
      this.toast.error(message);
    }
  }

  private validateCustomer(cliente: CustomerInfoModel | null): string | null {
    if (!cliente) {
      return 'No se pudo cargar la informacion del cliente.';
    }
    const hasMainData = cliente.nombre && cliente.linea && cliente.plan;
    if (!hasMainData) {
      return 'Los datos de cliente llegaron incompletos.';
    }
    if (!Number.isFinite(Number(cliente.saldo))) {
      return 'El saldo recibido no es valido.';
    }
    return null;
  }

  private validateConsumption(consumo: ConsumptionModel | null): string | null {
    if (!consumo) {
      return 'No se pudo cargar el consumo. Intenta nuevamente.';
    }
    const numbers = [
      consumo.datosConsumidos,
      consumo.datosPlan,
      consumo.minutosConsumidos,
      consumo.minutosPlan
    ];
    const hasInvalid = numbers.some(value => typeof value !== 'number' || Number.isNaN(value));
    if (hasInvalid) {
      return 'Los datos de consumo llegaron incompletos.';
    }
    if (consumo.datosPlan <= 0 || consumo.minutosPlan <= 0) {
      return 'Los valores del plan deben ser mayores a cero.';
    }
    return null;
  }
}
