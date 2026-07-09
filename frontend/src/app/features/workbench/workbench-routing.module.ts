import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { WorkbenchComponent } from './workbench.component';

const routes: Routes = [{ path: ':moduleKey', component: WorkbenchComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WorkbenchRoutingModule {}
