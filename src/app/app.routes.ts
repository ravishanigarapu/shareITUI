import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistarComponent } from './registar/registar.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {
    path:'',
    redirectTo: 'login',
    pathMatch:'full'
},
{
    path:'login',
    component:LoginComponent
},
{
    path:'signup',
    component:RegistarComponent
},
{
    path:'home',
    component:HomeComponent
}
];
