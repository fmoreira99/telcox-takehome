import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConsumptionModel } from '../../../shared/models/consumption.model';
import { CustomerInfoModel } from '../../../shared/models/customer-info.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ConsumptionService {

  private api = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  getConsumption() {
    return this.http.get<ConsumptionModel>(`${this.api}/api/consumo`);
  }

  getCustomerInfo() {
    return this.http.get<CustomerInfoModel>(`${this.api}/api/cliente`);
  }

  getHistory(): Observable<any[]> {
  return this.http.get<any[]>(`${this.api}/api/historial`);
}
}
