import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard.component';
import { AdministrationComponent } from './administration/administration.component';
import { UserModalComponent } from './administration/user-modal.component';
import { CategoryPlansComponent } from './category-plans/category-plans.component';
import { ClientManagementComponent } from './client-management/client-management.component';
import { DocumentsComponent } from './documents/documents.component';
import { ClientHistoryComponent } from './client-history/client-history.component';
import { PointOfSaleComponent } from './point-of-sale/point-of-sale.component';
import { ProductsComponent } from './products/products.component';
import { EnrollClientComponent } from './enroll-client/enroll-client.component';
import { TicketComponent } from './ticket/ticket.component';
import { MembershipsComponent } from './memberships/memberships.component';
import { MembershipManagementComponent } from './client-management/membership-management/membership-management.component';
import { AccessMonitorComponent } from './access-monitor/access-monitor.component';
import { UserCartComponent } from './user-cart/user-cart.component';
import { ClientDocumentsComponent } from './client-management/client-documents/client-documents.component';

const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' } // Wildcard route
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    AdministrationComponent,
    UserModalComponent,
    CategoryPlansComponent,
    ClientManagementComponent,
    DocumentsComponent,
    ClientHistoryComponent,
    PointOfSaleComponent,
    ProductsComponent,
    EnrollClientComponent,
    TicketComponent,
    MembershipsComponent,
    MembershipManagementComponent,
    AccessMonitorComponent,
    UserCartComponent,
    ClientDocumentsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
    BrowserAnimationsModule,
    NgChartsModule,
    HttpClientModule,
    RouterModule.forRoot(routes)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { } 