import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { Company } from './company.model';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {
  private readonly endpoint = 'companies';

  constructor(private apiClient: ApiClientService) {}

  getCompanies(): Observable<Company[]> {
    return this.apiClient
      .get<ApiResponse<Company[]>>(this.endpoint)
      .pipe(map((response) => response.data));
  }

  getCompanyById(id: number): Observable<Company> {
    return this.apiClient
      .get<ApiResponse<Company>>(`${this.endpoint}/${id}`)
      .pipe(map((response) => response.data));
  }

  createCompany(payload: Company): Observable<Company> {
    return this.apiClient
      .post<ApiResponse<Company>>(this.endpoint, this.toCreatePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateCompany(id: number, payload: Company): Observable<Company> {
    return this.apiClient
      .put<ApiResponse<Company>>(`${this.endpoint}/${id}`, this.toUpdatePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteCompany(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`${this.endpoint}/${id}`)
      .pipe(map(() => undefined));
  }

  private toCreatePayload(payload: Company): Partial<Company> {
    return {
      companyCode: payload.companyCode,
      companyName: payload.companyName,
      companyType: payload.companyType,
      email: payload.email,
      phone: payload.phone,
      tradeLicenseNumber: payload.tradeLicenseNumber,
      taxNumber: payload.taxNumber,
      logoUrl: payload.logoUrl,
      addressLine1: payload.addressLine1,
      addressLine2: payload.addressLine2,
      city: payload.city,
      district: payload.district,
      country: payload.country,
      postalCode: payload.postalCode
    };
  }

  private toUpdatePayload(payload: Company): Partial<Company> {
    return {
      ...this.toCreatePayload(payload),
      status: payload.status
    };
  }
}
