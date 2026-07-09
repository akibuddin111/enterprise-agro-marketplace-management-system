import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { AccessControlRoutingModule } from './access-control-routing.module';
import { PermissionFormComponent } from './pages/permission-form/permission-form.component';
import { PermissionMatrixComponent } from './pages/permission-matrix/permission-matrix.component';
import { RoleFormComponent } from './pages/role-form/role-form.component';
import { RoleListComponent } from './pages/role-list/role-list.component';

@NgModule({
  declarations: [RoleListComponent, PermissionMatrixComponent, RoleFormComponent, PermissionFormComponent],
  imports: [SharedModule, AccessControlRoutingModule]
})
export class AccessControlModule {}
