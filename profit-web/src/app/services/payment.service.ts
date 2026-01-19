import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Payment {
  id?: number;
  planes_clientes_id?: number;
  pago_fecha?: Date;
  concepto?: string;
  periodo_inicio?: Date;
  periodo_fin?: Date;
  cantidad?: number;
  metodos_pago?: MetodoPago;
}

export interface MetodoPago {
  id?: number;
  metodo?: string;
}

export interface PaymentInfo {
  membership_id: number;
  method: number;
}

export interface RevenueByMethod {
  method: string;
  total: number;
  count: number;
}

export interface RevenueByMonth {
  month: string;
  total: number;
  count: number;
}

export interface RevenueStatistics {
  totalRevenue: number;
  totalPayments: number;
  byPaymentMethod: RevenueByMethod[];
  byMonth: RevenueByMonth[];
  dateRange: {
    start: string | null;
    end: string | null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private dataUrl = '/api/payment/';

  constructor(public http: HttpClient) { }

  public consultarPorCliente(client_id: number): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.dataUrl + 'consultarPorCliente', {params: {client_id}});
  }

  public consultarMetodosPago(): Observable<MetodoPago[]> {
    return this.http.get<MetodoPago[]>(this.dataUrl + 'consultarMetodosPago');
  }

  public guardarPago(paymentInfo: PaymentInfo): Observable<void> {
    return this.http.post<void>(this.dataUrl + 'guardarPago', paymentInfo);
  }

  public getRevenueStatistics(startDate?: string, endDate?: string): Observable<RevenueStatistics> {
    const params: any = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    return this.http.get<RevenueStatistics>(this.dataUrl + 'revenue-statistics', { params });
  }
  
}