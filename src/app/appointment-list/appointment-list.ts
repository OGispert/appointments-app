import { Component } from '@angular/core';
import { Appointment } from '../models/appointment';
import { FormsModule } from '@angular/forms';
import { DatePipe } from "@angular/common"
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, DatePipe],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
  
export class AppointmentList implements OnInit {

  newAppointmentTitle = ''
  newAppointmentDate = new Date()

  appointments: Appointment[] = []

  ngOnInit(): void {
    let storedAppointments = localStorage.getItem('appointments')

    this.appointments = storedAppointments ? JSON.parse(storedAppointments) : []
  }

  addAppointment() {
    if (this.newAppointmentTitle.trim().length && this.newAppointmentDate) {
      let newAppointment: Appointment = {
        id: this.appointments.length + 1,
        title: this.newAppointmentTitle,
        date: this.newAppointmentDate
      };
      this.appointments.push(newAppointment);
      this.newAppointmentTitle = '';
      this.newAppointmentDate = new Date();

      localStorage.setItem('appointments', JSON.stringify(this.appointments))
    }
  }

  deleteAppointment(index: number) {
    this.appointments.splice(index, 1);
    localStorage.setItem('appointments', JSON.stringify(this.appointments))
  }
}
