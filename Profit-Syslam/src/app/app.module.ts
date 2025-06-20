import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';

import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard.component';
import { AdministrationComponent } from './administration/administration.component';
import { UserModalComponent } from './administration/user-modal.component';
import { CategoryPlansComponent } from './category-plans/category-plans.component';
import { ClassesManagementComponent } from './classes-management/classes-management.component';
import { ClientManagementComponent } from './client-management/client-management.component';
import { DocumentsComponent } from './documents/documents.component';
import { ClientHistoryComponent } from './client-history/client-history.component';
import { PointOfSaleComponent } from './point-of-sale/point-of-sale.component';
import { ProductsComponent } from './products/products.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    AdministrationComponent,
    UserModalComponent,
    CategoryPlansComponent,
    ClassesManagementComponent,
    ClientManagementComponent,
    DocumentsComponent,
    ClientHistoryComponent,
    PointOfSaleComponent,
    ProductsComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    BrowserAnimationsModule,
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }