import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';
import { ConsumptionService } from '../../consumption/services/consumption.service';
import { ToastService } from '../../../shared/services/toast.service';

interface HistoryEntry {
  periodo: string;
  datos: number;
  minutos: number;
}

@Component({
  selector: 'app-consumption-history',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './consumption-history.html',
  styleUrls: ['./consumption-history.scss']
})
export class ConsumptionHistory implements OnInit {

  loading = true;
  error: string | null = null;

  data: HistoryEntry[] = [];
  filteredData: HistoryEntry[] = [];
  filterDate = '';
  sortKey: 'datos' | 'minutos' | '' = '';
  sortDir: 'asc' | 'desc' = 'desc';

  constructor(
    private service: ConsumptionService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory() {
    this.loading = true;
    this.error = null;

    this.service.getHistory()
      .pipe(
        catchError(() => of(null)),
        finalize(() => this.loading = false)
      )
      .subscribe((result: any[] | null) => {
        if (result === null) {
          this.setError('No se pudo cargar el historial.');
          return;
        }

        const validated = this.validateHistory(result);
        if (validated === null) {
          this.setError('El historial recibido no es valido.');
          return;
        }

        if (validated.length === 0) {
          this.setError('No hay registros de historial para mostrar.', 'warning');
          return;
        }

        this.error = null;
        this.data = validated;
        this.applyFilterAndSort();
        this.toast.info('Historial actualizado');
      });
  }

  retry() {
    this.loadHistory();
  }

  onDateFilter(date: string) {
    this.filterDate = date;
    this.applyFilterAndSort();
  }

  onSort(key: 'datos' | 'minutos' | '') {
    this.sortKey = key;
    this.applyFilterAndSort();
  }

  onSortDir(dir: 'asc' | 'desc') {
    this.sortDir = dir;
    this.applyFilterAndSort();
  }

  private applyFilterAndSort() {
    const dateTerm = this.filterDate.trim();
    const filtered = !dateTerm
      ? [...this.data]
      : this.data.filter((item) => {
          const periodo = String(item.periodo ?? '');
          return periodo.includes(dateTerm);
        });

    const key = this.sortKey;
    if (!key) {
      this.filteredData = filtered;
      return;
    }

    const dir = this.sortDir === 'asc' ? 1 : -1;
    this.filteredData = [...filtered].sort((a, b) => {
      const aVal = Number(a[key] ?? 0);
      const bVal = Number(b[key] ?? 0);
      return (aVal - bVal) * dir;
    });
  }

  private validateHistory(result: any): HistoryEntry[] | null {
    if (!Array.isArray(result)) {
      return null;
    }

    const parsed: HistoryEntry[] = result
      .map((item) => ({
        periodo: String(item?.periodo ?? '').trim(),
        datos: Number(item?.datos),
        minutos: Number(item?.minutos),
      }))
      .filter((item) =>
        Boolean(item.periodo) &&
        Number.isFinite(item.datos) &&
        Number.isFinite(item.minutos)
      );

    return parsed;
  }

  private setError(message: string, toastType: 'error' | 'warning' = 'error') {
    const isSame = this.error === message;
    this.error = message;
    this.data = [];
    this.filteredData = [];

    if (isSame) {
      return;
    }

    if (toastType === 'warning') {
      this.toast.warning(message);
    } else {
      this.toast.error(message);
    }
  }
}
