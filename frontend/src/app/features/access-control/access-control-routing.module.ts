import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PermissionFormComponent } from './pages/permission-form/permission-form.component';
import { PermissionMatrixComponent } from './pages/permission-matrix/permission-matrix.component';
import { RoleFormComponent } from './pages/role-form/role-form.component';
import { RoleListComponent } from './pages/role-list/role-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'roles/list', pathMatch: 'full' },
  { path: 'roles', redirectTo: 'roles/list', pathMatch: 'full' },
  { path: 'roles/list', component: RoleListComponent },
  { path: 'roles/create', component: RoleFormComponent },
  { path: 'roles/edit/:id', component: RoleFormComponent },
  { path: 'permissions', redirectTo: 'permissions/list', pathMatch: 'full' },
  { path: 'permissions/list', component: PermissionMatrixComponent },
  { path: 'permissions/create', component: PermissionFormComponent },
  { path: 'permissions/edit/:id', component: PermissionFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccessControlRoutingModule {}
