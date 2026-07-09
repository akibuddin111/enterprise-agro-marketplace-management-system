import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BrandFormComponent } from './pages/brand-form/brand-form.component';
import { BrandListComponent } from './pages/brand-list/brand-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: BrandListComponent },
  { path: 'create', component: BrandFormComponent },
  { path: 'edit/:id', component: BrandFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BrandsRoutingModule {}
