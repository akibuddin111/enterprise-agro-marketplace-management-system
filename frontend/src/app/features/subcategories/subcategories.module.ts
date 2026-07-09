import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { SubcategoriesRoutingModule } from './subcategories-routing.module';
import { SubcategoryFormComponent } from './pages/subcategory-form/subcategory-form.component';
import { SubcategoryListComponent } from './pages/subcategory-list/subcategory-list.component';

@NgModule({
  declarations: [SubcategoryListComponent, SubcategoryFormComponent],
  imports: [SharedModule, SubcategoriesRoutingModule]
})
export class SubcategoriesModule {}
