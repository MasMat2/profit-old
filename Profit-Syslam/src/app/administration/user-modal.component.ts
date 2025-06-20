import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-modal',
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.css']
})
export class UserModalComponent {
  @Input() user: any;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();

  editedUser: any;

  ngOnInit() {
    // Clonar el usuario para no modificar el original directamente
    this.editedUser = this.user ? { ...this.user } : {};
  }

  onSave() {
    this.save.emit(this.editedUser);
  }

  onClose() {
    this.close.emit();
  }
} 