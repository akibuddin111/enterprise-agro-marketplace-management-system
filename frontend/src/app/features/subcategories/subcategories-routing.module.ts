import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SubcategoryFormComponent } from './pages/subcategory-form/subcategory-form.component';
import { SubcategoryListComponent } from './pages/subcategory-list/subcategory-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: SubcategoryListComponent },
  { path: 'create', component: SubcategoryFormComponent },
  { path: 'edit/:id', component: SubcategoryFormComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubcategoriesRoutingModule {}
