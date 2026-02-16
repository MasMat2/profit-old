import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

export interface GenderStatistic {
  gender: string;
  count: number;
}

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  private dataUrl = '/api/statistics/';

  constructor(public http: HttpClient) { }

  public getRevenueStatistics(startDate?: string, endDate?: string): Observable<RevenueStatistics> {
    const params: any = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    return this.http.get<RevenueStatistics>(this.dataUrl + 'revenue-statistics', { params });
  }

  public getGenderStatistics(): Observable<GenderStatistic[]> {
    return this.http.get<GenderStatistic[]>(this.dataUrl + 'gender-statistics');
  }
  
}