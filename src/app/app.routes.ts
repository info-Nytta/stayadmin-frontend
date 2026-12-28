import { Routes } from '@angular/router';
import { MainPage } from './pages/main-page/main-page';
import { GuestsPage } from './pages/guests-page/guests-page';
import { LoginPage } from './pages/login-page/login-page';
import { StayEditPage } from './pages/stay-edit-page/stay-edit-page';
import { StaysPage } from './pages/stays-page/stays-page';
import { SummaryPage } from './pages/summary-page/summary-page';
import { BookingPage } from './pages/booking-page/booking-page';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'summary',
        pathMatch: 'full', // Fontos: csak pontosan üres URL-nél irányít át
    },
    {
        path: 'stayadmin',
        component: MainPage,
        canActivate: [authGuard],
    },
    {
        path: 'guests',
        component: GuestsPage,
        canActivate: [authGuard],
    },
    {
        path: 'login',
        component: LoginPage,
    },
    {
        path: 'stayedit',       // új szálláshely hozzáadása
        component: StayEditPage,
        canActivate: [authGuard],
    },
    { 
        path: 'stayedit/:id',   // id azonosítójú szálláshely szerkesztése
        component: StayEditPage, 
        canActivate: [authGuard],
    },
    {
        path: 'stays',
        component: StaysPage,
        canActivate: [authGuard],
    },
    {
        path: 'summary',
        component: SummaryPage,
        canActivate: [authGuard],
    },
    {
        path: 'booking',
        component: BookingPage,
        canActivate: [authGuard],
    },
    {
        path: '**',
        redirectTo: 'summary',
    }

];
