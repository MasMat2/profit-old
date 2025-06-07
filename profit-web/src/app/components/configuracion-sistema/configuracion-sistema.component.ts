import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

type ConfigTab = 'horarios' | 'impuestos' | 'vencimientos' | 'negocio';

@Component({
  selector: 'app-configuracion-sistema',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './configuracion-sistema.component.html',
  styleUrls: ['./configuracion-sistema.component.scss']
})
export class ConfiguracionSistemaComponent implements OnInit {

  activeTab: ConfigTab = 'horarios';
  logoPreviewUrl: string | ArrayBuffer | null = null;

  horariosForm: FormGroup;
  impuestosForm: FormGroup;
  vencimientosForm: FormGroup;
  negocioForm: FormGroup;

  weekDays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  constructor(private fb: FormBuilder) {
    this.horariosForm = this.fb.group({
      apertura: ['06:00'],
      cierre: ['22:00'],
      dias: this.fb.group({
        Lunes: [true], Martes: [true], Miércoles: [true], Jueves: [true], Viernes: [true], Sábado: [true], Domingo: [false]
      }),
      horarioDiferenciado: [false]
    });

    this.impuestosForm = this.fb.group({
      iva: [16],
      moneda: ['MXN'],
      simbolo: ['$'],
      redondeo: [true]
    });

    this.vencimientosForm = this.fb.group({
      diasRecordatorio: [3],
      textoRecordatorio: ['Tu plan está a punto de vencer. ¡Renueva para no perder tus beneficios!'],
      enviarPorCorreo: [true],
      enviarPorWhatsApp: [false]
    });

    this.negocioForm = this.fb.group({
      nombre: ['Profit Health & Fitness'],
      rfc: ['PRO123456XYZ'],
      direccion: ['Av. Siempre Viva 123, Sprinfield'],
      telefono: ['55 1234 5678'],
      correo: ['contacto@profit-gym.com'],
      logo: [null]
    });
  }

  ngOnInit(): void { }

  selectTab(tab: ConfigTab) {
    this.activeTab = tab;
  }

  onFileChange(event: Event) {
    const reader = new FileReader();
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length) {
      const file = input.files[0];
      reader.onload = () => {
        this.logoPreviewUrl = reader.result;
        this.negocioForm.patchValue({ logo: file });
      };
      reader.readAsDataURL(file);
    }
  }

  testReminder() {
    alert('Prueba de envío de recordatorio...');
  }
} 