import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { AllocationDetailsComponent } from './pages/allocation-details/allocation-details.component';
import { AllocationFormComponent } from './pages/allocation-form/allocation-form.component';
import { AllocationListComponent } from './pages/allocation-list/allocation-list.component';
import { PaymentAllocationsRoutingModule } from './payment-allocations-routing.module';

@NgModule({
  declarations: [AllocationListComponent, AllocationDetailsComponent, AllocationFormComponent],
  imports: [SharedModule, PaymentAllocationsRoutingModule]
})
export class PaymentAllocationsModule {}
