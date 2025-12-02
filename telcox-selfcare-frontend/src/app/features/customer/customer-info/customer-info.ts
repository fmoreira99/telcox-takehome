import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { ConsumptionService } from '../../consumption/services/consumption.service';
import { CustomerInfoModel } from '../../../shared/models/customer-info.model';
import { ToastService } from '../../../shared/services/toast.service';

@Component({
  selector: 'app-customer-info',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './customer-info.html',
  styleUrls: ['./customer-info.scss'],
})
export class CustomerInfo implements OnInit {

  loading = true;
  error: string | null = null;

  data: CustomerInfoModel | null = null;

  constructor(
    private service: ConsumptionService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadCustomer();
  }

  loadCustomer() {
    this.loading = true;
    this.error = null;

    this.service.getCustomerInfo()
      .pipe(
        catchError(() => {
          this.setError('No se pudo cargar la informacion del cliente.');
          return of(null);
        }),
        finalize(() => this.loading = false)
      )
      .subscribe((res) => {
        const validationError = this.validateCustomer(res);
        if (validationError) {
          this.setError(validationError);
          return;
        }
        this.data = res;
        this.toast.success('Informacion del cliente actualizada');
      });
  }

  retry() {
    this.loadCustomer();
  }

  private validateCustomer(res: CustomerInfoModel | null): string | null {
    if (!res) {
      return 'No se pudo cargar la informacion del cliente.';
    }
    const isValidSaldo = Number.isFinite(Number(res.saldo));
    const hasMainData = Boolean(res.nombre && res.linea && res.plan && res.renovacion);
    if (!hasMainData) {
      return 'Los datos de cliente estan incompletos.';
    }
    if (!isValidSaldo) {
      return 'El saldo recibido no es valido.';
    }
    return null;
  }

  private setError(message: string) {
    const isSame = this.error === message;
    this.error = message;
    this.data = null;
    if (!isSame) {
      this.toast.error(message);
    }
  }
}
