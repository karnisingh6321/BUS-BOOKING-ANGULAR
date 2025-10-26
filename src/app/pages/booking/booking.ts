import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { SearchService } from '../../service/search-service';
import { BookingTicket, BusBookingPassenger, IScheduleData } from '../../model/model';

@Component({
  selector: 'app-booking',
  imports: [FormsModule, CommonModule, DatePipe],
  templateUrl: './booking.html',
  styleUrl: './booking.css'
})
export class Booking {
  seats = Array.from({ length: 30 }, (_, i) => ({
    number: i + 1,
    selected: false

}));

 booked : number[] = [];

 activatedRoute = inject(ActivatedRoute);
 searchService = inject(SearchService);
 scheduleData! : IScheduleData;
 seatNoList: number[]=[];
 bookTicketObj: BookingTicket = new BookingTicket();
 bookedSeatList : number[] = [];
 
 constructor() {
  this.activatedRoute.params.subscribe((res:any)=> {
    const scheduleId = res.scheduleId
    this.bookTicketObj.custId = 11155;
    this.bookTicketObj.scheduleId = scheduleId;
    this.getBusDetails(scheduleId)
    this.getBookedSeats(scheduleId);
  })
 }

 getBusDetails(scheduleId : number){
  this.searchService.getBusScheduleById(scheduleId).subscribe((res:IScheduleData)=> {
    console.log(res);
    this.scheduleData = res;
    for (let index = 1; index <= this.scheduleData.totalSeats; index++) {
      this.seatNoList.push(index)
      
    }

  })

 }

 getBookedSeats(scheduleId : number){
  this.searchService.getBookedSeats(scheduleId).subscribe((res:any)=> {
    this.booked = res;
    // for (let index = 1; index <= this.scheduleData.totalSeats; index++) {
    //   this.seatNoList.push(index)
      
    // }

  })

 }

//  checkIfBooked(seatNo : number) {
//   const check = this.bookedSeatList.find(m => m == seatNo);
//   if(check == undefined) {
//     return false;
//   } else {
//     return true;
//   }
//   }

 checkIfBooked(seatNo: number): boolean {
  return this.booked.includes(seatNo);
}


 checkIfSeatIsSelected(seatNo: number): boolean {
  return this.selectedSeats.includes(seatNo);
}



 selectedSeats: number[] = [];
  passengers: { name: string; age: number; gender: string }[] = [];
  fare = 500;
  tax = 50;

  email = '';
  phone = '';

  get totalAmount() {
    return this.selectedSeats.length * (this.fare + this.tax);
  }

   toggleSeat(seat: any) {
  if (this.checkIfBooked(seat.number)) return;

  seat.selected = !seat.selected;

  if (seat.selected) {
    this.selectedSeats.push(seat.number);
    this.passengers.push({ name: '', age: 0, gender: '' });
  } else {
    const index = this.selectedSeats.indexOf(seat.number);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
      this.passengers.splice(index, 1);
    }
  }
}

  bookTicket() {
  const booking = new BookingTicket();

  // Example: Set customer and schedule info
  booking.custId = 11155; // Replace with actual logged-in user ID if available
  booking.scheduleId = this.bookTicketObj.scheduleId; // Replace with actual scheduleId from selected bus
  booking.bookingDate = new Date();

  // Fill busBookingPassengers
  booking.busBookingPassengers = this.passengers.map((p, i) => {
    const passenger = new BusBookingPassenger();
    passenger.passengerName = p.name;
    passenger.age = p.age;
    passenger.gender = p.gender;
    passenger.seatNo = this.selectedSeats[i];
    return passenger;
  });

  // Submit to backend
  this.searchService.createNewBooking(booking).subscribe(
    (res:any) => {
      alert('Ticket booked successfully!');
    }
  )
}
}
