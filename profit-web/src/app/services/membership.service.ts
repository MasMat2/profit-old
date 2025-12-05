import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ClientPlan } from './client.service'

export interface Payment {
  id?: number;
  planes_clientes_id?: number;
  payment_date?: Date;
  concept?: string;
  period_start?: Date;
  period_end?: Date;
  amount?: number;
  payment_method?: string;
}

@Injectable({
  providedIn: 'root'
})
export class MembershipService {
  private dataUrl = '/api/membership/';

  constructor(public http: HttpClient) { }
  
  public consultarPorCliente(client_id: number): Observable<ClientPlan[]> {
    return this.http.get<ClientPlan[]>(this.dataUrl + 'consultarPorCliente', {params: {client_id}});
  }
  
}