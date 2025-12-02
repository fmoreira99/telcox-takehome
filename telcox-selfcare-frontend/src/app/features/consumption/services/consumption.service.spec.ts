import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ConsumptionService } from './consumption.service';
import { environment } from '../../../../environments/environment';

describe('ConsumptionService', () => {
  let service: ConsumptionService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ConsumptionService],
    });

    service = TestBed.inject(ConsumptionService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('llama /api/consumo', () => {
    service.getConsumption().subscribe(res => {
      expect(res.datosPlan).toBe(5000);
    });

    const req = http.expectOne(`${environment.apiBaseUrl}/api/consumo`);
    expect(req.request.method).toBe('GET');
    req.flush({ datosPlan: 5000, datosConsumidos: 1000, minutosPlan: 120, minutosConsumidos: 30, saldo: 0 });
  });

  it('llama /api/cliente', () => {
    service.getCustomerInfo().subscribe(res => {
      expect(res.nombre).toBe('Test');
    });

    const req = http.expectOne(`${environment.apiBaseUrl}/api/cliente`);
    expect(req.request.method).toBe('GET');
    req.flush({ nombre: 'Test', linea: '099', plan: 'X', renovacion: '2025-01-01', saldo: 10 });
  });
});
