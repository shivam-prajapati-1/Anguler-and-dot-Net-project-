import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CountryComponent } from "./components/country/country";
import { DistrictComponent } from "./components/district/district";
import { LanguageComponent } from './components/language/language';
import { StateComponent } from './components/state/state';
import { UsersComponent } from './components/user/user';

import { LoginComponent } from './auth/login/login';
import { SignupComponent } from './auth/signup/signup';
import { AboutComponent } from './pages/about/about';
import { ServiceComponent } from './pages/service/service'; 
import { HomeComponent } from './pages/home/home';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CountryComponent, DistrictComponent,LanguageComponent,StateComponent,UsersComponent, LoginComponent, SignupComponent, AboutComponent, ServiceComponent, HomeComponent, RouterLink,RouterLinkActive],  
  templateUrl: './app.html',
   styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('my-app');
}
