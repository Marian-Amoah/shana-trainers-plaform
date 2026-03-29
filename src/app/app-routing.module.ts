import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './core/auth/login/login.component';
import { SignupComponent } from './core/auth/signup/signup.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
<<<<<<< HEAD
import { ModulesComponent } from './pages/modules/modules.component';
=======
>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c

// const routes: Routes = [
//   { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
//   { path: 'dashboard', component: DashboardComponent },
//   // { path: 'courses', component: MyCoursesComponent },
//   // Add paths for Students, Analytics, etc.
// ];

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'dashboard', component: DashboardComponent },
<<<<<<< HEAD
  { path: 'modules', component: ModulesComponent },
=======
>>>>>>> 8c6fe533b6a8459fd10373edeaf48ae463d44b1c
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
