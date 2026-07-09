import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MediaUploadComponent } from './pages/media-upload/media-upload.component';

const routes: Routes = [
  { path: 'upload/:productId', component: MediaUploadComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductMediaRoutingModule {}
