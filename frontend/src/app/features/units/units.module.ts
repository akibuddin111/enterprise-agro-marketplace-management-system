import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { UnitFormComponent } from './pages/unit-form/unit-form.component';
import { UnitListComponent } from './pages/unit-list/unit-list.component';
import { UnitsRoutingModule } from './units-routing.module';

@NgModule({
  declarations: [UnitListComponent, UnitFormComponent],
  imports: [SharedModule, UnitsRoutingModule]
})
export class UnitsModule {}
