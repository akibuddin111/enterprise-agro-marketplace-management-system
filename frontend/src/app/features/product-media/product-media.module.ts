import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { MediaUploadComponent } from './pages/media-upload/media-upload.component';
import { ProductMediaRoutingModule } from './product-media-routing.module';

@NgModule({
  declarations: [MediaUploadComponent],
  imports: [SharedModule, ProductMediaRoutingModule]
})
export class ProductMediaModule {}
