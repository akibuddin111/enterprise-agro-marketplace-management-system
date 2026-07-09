import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { CompanyDetailsComponent } from './pages/company-details/company-details.component';
import { CompanyFormComponent } from './pages/company-form/company-form.component';
import { CompanyListComponent } from './pages/company-list/company-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: CompanyListComponent },
  { path: 'create', component: CompanyFormComponent },
  { path: 'details/:id', component: CompanyDetailsComponent },
  { path: 'edit/:id', component: CompanyFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompaniesRoutingModule {}
