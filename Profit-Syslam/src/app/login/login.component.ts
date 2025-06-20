import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  @Output() loginSuccess = new EventEmitter<void>();

  login(): void {
    // Por ahora, usaremos credenciales de prueba.
    // Más adelante, esto llamaría a un servicio de autenticación.
    if (this.username === 'admin' && this.password === 'admin') {
      this.loginSuccess.emit();
    } else {
      this.error = 'Usuario o contraseña incorrectos.';
    }
  }
} 