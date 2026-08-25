import { Routes } from '@angular/router';
import { Dashboards } from './pages/dashboards/dashboards';
import { Transactions } from './pages/transactions/transactions';
import { Report } from './pages/report/report';
import { Setting } from './pages/setting/setting';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { authGuard } from './guards/auth.guard';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
    {path:'', redirectTo: 'dashboard', pathMatch: 'full'},
    {path:'login', component: Login},
    {path: 'signup', component: Signup},


    {path: 'dashboard', component: Dashboards, canActivate:[authGuard]},
    {path: 'transactions', component: Transactions, canActivate:[authGuard]},
    {path: 'reports', component: Report, canActivate:[authGuard]},
    {path: 'settings', component: Setting, canActivate:[authGuard]},
    {path: 'profile', component: Profile, canActivate:[authGuard]}
    

];
