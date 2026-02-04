import { Routes } from '@angular/router';
import { Login } from './login/login';
import { EmployeeDashboard } from './employee-dashboard/employee-dashboard';
import { EmployeeList } from './employee-list/employee-list';
import { Header } from './header/header';
import { Admin } from './admin/admin';
import { authGuard } from './auth-guard';
import { CanActivate } from '@angular/router';
import { EmployeeForm } from './employee-form/employee-form';

export const routes: Routes = [
  

  { path: '', component: Login },
  { path: 'login', component: Login },
  { path: 'admin', component: Admin, canActivate : [authGuard] },
  { path: 'form', component: EmployeeForm, canActivate : [authGuard] },
  { path: 'dashboard', component: EmployeeDashboard },
  { path: 'header', component: Header },
  { path: 'employees', component: EmployeeList },
];
