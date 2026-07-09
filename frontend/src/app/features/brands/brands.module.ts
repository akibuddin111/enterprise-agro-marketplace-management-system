import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { BrandsRoutingModule } from './brands-routing.module';
import { BrandFormComponent } from './pages/brand-form/brand-form.component';
import { BrandListComponent } from './pages/brand-list/brand-list.component';

@NgModule({
  declarations: [BrandListComponent, BrandFormComponent],
  imports: [SharedModule, BrandsRoutingModule]
})
export class BrandsModule {}
