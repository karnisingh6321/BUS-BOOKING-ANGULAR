import { Routes } from '@angular/router';
import { Search } from './pages/search/search';
import { Booking } from './pages/booking/booking';
import { SearchResult } from './pages/search-result/search-result';
import { MyBookings } from './pages/my-bookings/my-bookings';


export const routes: Routes = [

    {
        path:'',
        redirectTo:'search',
        pathMatch:'full'
    },
    {
        path:'search',
        component:Search
    },
    {
        path:'booking/:scheduleId',
        component:Booking
    },
    {
        path:'search-result/:from/:to/:date',
        component:SearchResult
    },
    {
        path:'my-bookings',
        component:MyBookings
    }
];
