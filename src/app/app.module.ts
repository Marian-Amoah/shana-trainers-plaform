import { NgModule } from '@angular/core';
<<<<<<< HEAD
import { BrowserModule } from '@angular/platform-browser';
=======
// import { NgApexchartsModule } from 'ng-apexcharts';
import { BrowserModule } from '@angular/platform-browser';

>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LoginComponent } from './core/auth/login/login.component';
import { SignupComponent } from './core/auth/signup/signup.component';
<<<<<<< HEAD
import { ModulesComponent } from './pages/modules/modules.component';
import { ReactiveFormsModule } from '@angular/forms';
=======
>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    DashboardComponent,
    LoginComponent,
<<<<<<< HEAD
    SignupComponent,
    ModulesComponent
=======
    SignupComponent
>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c
  ],
  imports: [
    BrowserModule,
    NgApexchartsModule,
    AppRoutingModule,
<<<<<<< HEAD
    ReactiveFormsModule
=======
>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
