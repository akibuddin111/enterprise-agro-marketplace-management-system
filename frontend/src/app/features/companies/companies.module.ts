import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { CompaniesRoutingModule } from './companies-routing.module';
import { CompanyDetailsComponent } from './pages/company-details/company-details.component';
import { CompanyFormComponent } from './pages/company-form/company-form.component';
import { CompanyListComponent } from './pages/company-list/company-list.component';

@NgModule({
  declarations: [CompanyListComponent, CompanyFormComponent, CompanyDetailsComponent],
  imports: [SharedModule, CompaniesRoutingModule]
})
export class CompaniesModule {}
