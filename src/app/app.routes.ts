import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { PreregitorComponent } from './pages/preregitor/preregitor';
import { HomeComponent } from './pages/home/home';
import { NgModule } from '@angular/core';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'preregitor', component: PreregitorComponent },
  {path: 'home', component: HomeComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule{
  
}
