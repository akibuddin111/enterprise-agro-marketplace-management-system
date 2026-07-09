import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { ApiClientService, ApiResponse } from '../../core/services/api-client.service';

export interface RoleRow {
  id?: number;
  code: string;
  name: string;
  description: string;
  systemRole?: boolean;
  status: string;
}

export interface PermissionCatalogRow {
  id: number;
  code: string;
  name: string;
  moduleName: string;
  description: string;
  status: string;
}

export interface PermissionRow {
  moduleName: string;
  permissionCode: string;
  roleCoverage: string[];
}

export interface RolePermissionRow {
  id: number;
  roleId: number;
  roleCode: string;
  permissionId: number;
  permissionCode: string;
  moduleName: string;
  createdAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AccessControlService {
  constructor(private apiClient: ApiClientService) {}

  getRoles(): Observable<RoleRow[]> {
    return this.apiClient
      .get<ApiResponse<RoleRow[]>>('roles')
      .pipe(map((response) => response.data || []));
  }

  getRoleById(id: number): Observable<RoleRow> {
    return this.apiClient
      .get<ApiResponse<RoleRow>>(`roles/${id}`)
      .pipe(map((response) => response.data));
  }

  createRole(payload: RoleRow): Observable<RoleRow> {
    return this.apiClient
      .post<ApiResponse<RoleRow>>('roles', this.toRolePayload(payload))
      .pipe(map((response) => response.data));
  }

  updateRole(id: number, payload: RoleRow): Observable<RoleRow> {
    return this.apiClient
      .put<ApiResponse<RoleRow>>(`roles/${id}`, this.toRolePayload(payload))
      .pipe(map((response) => response.data));
  }

  deleteRole(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`roles/${id}`)
      .pipe(map(() => undefined));
  }

  getPermissionMatrix(): Observable<PermissionRow[]> {
    return this.apiClient
      .get<ApiResponse<PermissionRow[]>>('permissions/matrix')
      .pipe(map((response) => response.data || []));
  }

  getPermissions(): Observable<PermissionCatalogRow[]> {
    return this.apiClient
      .get<ApiResponse<PermissionCatalogRow[]>>('permissions')
      .pipe(map((response) => response.data || []));
  }

  getPermissionById(id: number): Observable<PermissionCatalogRow> {
    return this.apiClient
      .get<ApiResponse<PermissionCatalogRow>>(`permissions/${id}`)
      .pipe(map((response) => response.data));
  }

  createPermission(payload: PermissionCatalogRow): Observable<PermissionCatalogRow> {
    return this.apiClient
      .post<ApiResponse<PermissionCatalogRow>>('permissions', this.toPermissionPayload(payload))
      .pipe(map((response) => response.data));
  }

  updatePermission(id: number, payload: PermissionCatalogRow): Observable<PermissionCatalogRow> {
    return this.apiClient
      .put<ApiResponse<PermissionCatalogRow>>(`permissions/${id}`, this.toPermissionPayload(payload))
      .pipe(map((response) => response.data));
  }

  deletePermission(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`permissions/${id}`)
      .pipe(map(() => undefined));
  }

  getRolePermissions(roleId?: number, permissionId?: number): Observable<RolePermissionRow[]> {
    const params: Record<string, number> = {};

    if (roleId) {
      params['roleId'] = roleId;
    }

    if (permissionId) {
      params['permissionId'] = permissionId;
    }

    return this.apiClient
      .get<ApiResponse<RolePermissionRow[]>>('role-permissions', Object.keys(params).length ? params : undefined)
      .pipe(map((response) => response.data || []));
  }

  assignRolePermission(roleId: number, permissionId: number): Observable<RolePermissionRow> {
    return this.apiClient
      .post<ApiResponse<RolePermissionRow>>('role-permissions', { roleId, permissionId })
      .pipe(map((response) => response.data));
  }

  removeRolePermission(id: number): Observable<void> {
    return this.apiClient
      .delete<ApiResponse<void>>(`role-permissions/${id}`)
      .pipe(map(() => undefined));
  }

  private toRolePayload(payload: RoleRow): Partial<RoleRow> {
    return {
      code: payload.code,
      name: payload.name,
      description: payload.description,
      systemRole: payload.systemRole ?? false,
      status: payload.status
    };
  }

  private toPermissionPayload(payload: PermissionCatalogRow): Partial<PermissionCatalogRow> {
    return {
      code: payload.code,
      name: payload.name,
      moduleName: payload.moduleName,
      description: payload.description,
      status: payload.status
    };
  }
}
