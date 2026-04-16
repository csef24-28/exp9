import { Routes } from '@angular/router';
import { Home } from './home/home'; // Correct for home.ts
import { Profile } from './profile/profile'; // Correct for profile.ts

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'profile', component: Profile }
];