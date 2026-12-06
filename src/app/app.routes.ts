import { Routes } from '@angular/router';
import { MainPage } from './pages/main-page/main-page';
import { GuestsPage } from './pages/guests-page/guests-page';
import { LoginPage } from './pages/login-page/login-page';
import { StayEditPage } from './pages/stay-edit-page/stay-edit-page';
import { StaysPage } from './pages/stays-page/stays-page';
import { SummaryPage } from './pages/summary-page/summary-page';
import { BookingPage } from './pages/booking-page/booking-page';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'stayadmin',
        pathMatch: 'full', // Fontos: csak pontosan üres URL-nél irányít át
    },
    {
        path: 'stayadmin',
        component: MainPage,
    },
    {
        path: 'guests',
        component: GuestsPage,
    },
    {
        path: 'login',
        component: LoginPage,
    },
    {
        path: 'stayedit',       // új szálláshely hozzáadása
        component: StayEditPage,
    },
    { 
        path: 'stayedit/:id',   // id azonosítójú szálláshely szerkesztése
        component: StayEditPage 
    },
    {
        path: 'stays',
        component: StaysPage,
    },
    {
        path: 'summary',
        component: SummaryPage,
    },
    {
        path: 'booking',
        component: BookingPage,
    },
    {
        path: '**',
        redirectTo: 'stayadmin',
    }

];
