import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ConsumptionDashboard } from './consumption-dashboard';
import { ConsumptionService } from '../services/consumption.service';
import { ToastService } from '../../../shared/services/toast.service';

const mockToast = {
  success: vi.fn(),
  error: vi.fn(),
};

const baseCliente = { nombre: 'Cliente', linea: '099', plan: 'Plan', renovacion: '2025-01-01', saldo: 10 };
const baseConsumo = { datosConsumidos: 100, datosPlan: 500, minutosConsumidos: 20, minutosPlan: 100, saldo: 0 };

describe('ConsumptionDashboard', () => {
  let fixture: any;
  let component: ConsumptionDashboard;
  let service: any;

  beforeEach(() => {
    service = {
      getCustomerInfo: vi.fn().mockReturnValue(of(baseCliente)),
      getConsumption: vi.fn().mockReturnValue(of(baseConsumo)),
    };

    TestBed.configureTestingModule({
      imports: [ConsumptionDashboard],
      providers: [
        { provide: ConsumptionService, useValue: service },
        { provide: ToastService, useValue: mockToast },
      ],
    });

    fixture = TestBed.createComponent(ConsumptionDashboard);
    component = fixture.componentInstance;
  });

  it('carga datos y calcula porcentajes', async () => {
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.data).toEqual(baseConsumo);
    expect(component.saldo).toBe(10);
    expect(component.datosPerc).toBe(20);
    expect(component.minutosPerc).toBe(20);
    expect(mockToast.success).toHaveBeenCalledWith('Consumo actualizado');
  });

  it('muestra error cuando falla la carga de consumo', async () => {
    service.getConsumption.mockReturnValue(throwError(() => new Error('fail')));

    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.error).toBe('No se pudo cargar el consumo. Intenta nuevamente.');
    expect(component.data).toBeNull();
    expect(mockToast.error).toHaveBeenCalledWith('No se pudo cargar el consumo. Intenta nuevamente.');
  });
});
