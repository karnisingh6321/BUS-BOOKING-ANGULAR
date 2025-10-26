import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookingTicket, IScheduleData } from '../model/model';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  constructor(private http:HttpClient) {

  }

  searchBus(fromId: string, toId: string, date: string) {
    return this.http.get("https://api.freeprojectapi.com/api/BusBooking/searchBus2?fromLocation="+fromId+"&toLocation="+toId+"&travelDate="+date+"")
  }
  
  getBusScheduleById(scheduleId : number) : Observable<IScheduleData> {
    return this.http.get<IScheduleData>("https://api.freeprojectapi.com/api/BusBooking/GetBusScheduleById?id="+scheduleId+"")
  }

  createNewBooking(obj: BookingTicket) {
    return this.http.post("https://api.freeprojectapi.com/api/BusBooking/PostBusBooking", obj)
  }

  getBookedSeats(scheduleId :number) {
    return this.http.get("https://api.freeprojectapi.com/api/BusBooking/getBookedSeats?shceduleId="+scheduleId+"")
  }
}
