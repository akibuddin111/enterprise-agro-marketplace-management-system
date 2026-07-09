import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';
import { UserRecord } from './user.model';

export interface UserRoleRow {
  id: number;
  userId: number;
  userCode: string;
  fullName: string;
  roleId: number;
  roleCode: string;
  roleName: string;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly endpoint = 'users';

  constructor(private apiClient: ApiClientService) {}

  getUsers(): Observable<UserRecord[]> {
    return this.apiClient
      .get<ApiResponse<UserRecord[]>>(this.endpoint)
      .pipe(map((response) => response.data || []));
  }

  getUserById(id: number): Observable<UserRecord> {
    return this.apiClient
      .get<ApiResponse<UserRecord>>(`${this.endpoint}/${id}`)
      .pipe(map((response) => response.data));
  }

  createUser(payload: UserRecord): Observable<UserRecord> {
    return this.apiClient
      .post<ApiResponse<UserRecord>>(this.endpoint, this.toPayload(payload))
      .pipe(map((response) => response.data));
  }

  updateUser(id: number, payload: UserRecord): Observable<UserRecord> {
    return this.apiClient
      .put<ApiResponse<UserRecord>>(`${this.endpoint}/${id}`, this.toPayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteUser(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`${this.endpoint}/${id}`)
      .pipe(map(() => undefined));
  }

  getUserRoles(userId?: number, roleId?: number): Observable<UserRoleRow[]> {
    const params: Record<string, number> = {};

    if (userId) {
      params['userId'] = userId;
    }

    if (roleId) {
      params['roleId'] = roleId;
    }

    return this.apiClient
      .get<ApiResponse<UserRoleRow[]>>('user-roles', Object.keys(params).length ? params : undefined)
      .pipe(map((response) => response.data || []));
  }

  assignUserRole(userId: number, roleId: number): Observable<UserRoleRow> {
    return this.apiClient
      .post<ApiResponse<UserRoleRow>>('user-roles', { userId, roleId })
      .pipe(map((response) => response.data));
  }

  removeUserRole(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`user-roles/${id}`)
      .pipe(map(() => undefined));
  }

  private toPayload(payload: UserRecord): Partial<UserRecord> {
    return {
      userCode: payload.userCode,
      fullName: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      userType: payload.userType,
      status: payload.status
    };
  }
}
