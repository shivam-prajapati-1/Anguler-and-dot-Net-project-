import { Routes } from '@angular/router';
import { CountryComponent } from './components/country/country';
import { DistrictComponent } from './components/district/district';
import { LanguageComponent } from './components/language/language';
import { StateComponent } from './components/state/state';
import { UsersComponent } from './components/user/user';
import { LoginComponent } from './auth/login/login';
import { SignupComponent } from './auth/signup/signup';
import { ServiceComponent } from './pages/service/service';
import { AboutComponent } from './pages/about/about';
import { HomeComponent } from './pages/home/home';


export const routes: Routes = [
    {path: '', component : HomeComponent},
    {path: 'country', component: CountryComponent},
     { path: 'district', component: DistrictComponent},   
     { path: 'language', component: LanguageComponent },
     {path: 'state', component: StateComponent},
      { path: 'login', component: LoginComponent},
     { path: 'signup', component: SignupComponent},
     { path: 'about', component: AboutComponent},
     { path: 'service', component: ServiceComponent},
     {path : 'users', component: UsersComponent}
     
     
    
        

];
