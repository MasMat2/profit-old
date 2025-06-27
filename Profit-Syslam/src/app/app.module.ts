import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgChartsModule } from 'ng2-charts';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { HttpClientModule } from '@angular/common/http';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';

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
import { EnrollClientComponent } from './enroll-client/enroll-client.component';
import { TicketComponent } from './ticket/ticket.component';
import { MembershipsComponent } from './memberships/memberships.component';
import { MembershipManagementComponent } from './client-management/membership-management/membership-management.component';
import { AccessMonitorComponent } from './access-monitor/access-monitor.component';

const routes: Routes = [
  { path: 'memberships', component: MembershipsComponent },
  { path: 'memberships-management', component: MembershipManagementComponent },
  { path: '**', redirectTo: 'dashboard' } // Wildcard route for a 404 page
];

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
    ProductsComponent,
    EnrollClientComponent,
    TicketComponent,
    MembershipsComponent,
    MembershipManagementComponent,
    AccessMonitorComponent
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    BrowserAnimationsModule,
    NgChartsModule,
    RouterModule.forRoot(routes),
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    HttpClientModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }