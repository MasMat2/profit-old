import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ParametersService, BusinessParameters } from '../../services/parameters.service';

@Component({
  selector: 'app-administration',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.scss']
})
export class AdministrationComponent implements OnInit {
  businessInfo = {
    id: 0,
    logo: null as File | null,
    businessName: '',
    address: '',
    colony: '',
    city: '',
    state: '',
    phone: '',
    branchNumber: 1 
  };

  logoPreview: string | null = null;  
  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private parametersService: ParametersService) {}

  ngOnInit(): void {
    this.loadParameters();
  }

  loadParameters(): void {
    this.isLoading = true;
    this.parametersService.getParameters().subscribe({
      next: (data: BusinessParameters) => {
        if (data) {
          this.businessInfo.id = data.id;
          this.businessInfo.businessName = data.empresa || '';
          this.businessInfo.address = data.dir1 || '';
          this.businessInfo.colony = data.dir2 || '';
          this.businessInfo.city = data.dir3 || '';
          this.businessInfo.phone = data.tels || '';
          this.businessInfo.branchNumber = data.sucursal || 1;
          
          if (data.logocte) {
            this.logoPreview = data.logocte;
          }
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading parameters:', error);
        this.errorMessage = 'Error al cargar la información del negocio';
        this.isLoading = false;
      }
    });
  }

  onLogoSelect(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.businessInfo.logo = file;

      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.logoPreview = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  saveBusinessInfo(): void {
    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    const updateData = {
      id: this.businessInfo.id,
      empresa: this.businessInfo.businessName,
      dir1: this.businessInfo.address,
      dir2: this.businessInfo.colony,
      dir3: this.businessInfo.city,
      tels: this.businessInfo.phone,
      sucursal: this.businessInfo.branchNumber,
      logocte: this.logoPreview || '',
      usumod: 1
    };

    this.parametersService.updateParameters(updateData as any).subscribe({
      next: (data) => {
        this.successMessage = 'Información guardada correctamente';
        this.isLoading = false;
        setTimeout(() => this.successMessage = '', 3000);
      },
      error: (error) => {
        console.error('Error saving parameters:', error);
        this.errorMessage = 'Error al guardar la información';
        this.isLoading = false;
      }
    });
  }
}
