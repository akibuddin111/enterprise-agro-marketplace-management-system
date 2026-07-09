import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-form-actions',
  templateUrl: './form-actions.component.html',
  styleUrls: ['./form-actions.component.css']
})
export class FormActionsComponent {
  @Input() saveLabel = 'Save';
  @Input() resetLabel = 'Reset';
  @Input() cancelLabel = 'Cancel';
  @Input() saveDisabled = false;

  @Output() save = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
