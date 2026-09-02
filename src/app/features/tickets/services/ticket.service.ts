import { Injectable } from '@angular/core';
import { Ticket, TicketStatus } from '../models/ticket.model';

export class TicketService {

  private tickets: Ticket[] = [
    { id: 1, title: 'DEV-001', complexity: 'Easy', status: TicketStatus.Open },
    { id: 2, title: 'DEV-002', complexity: 'Medium', status: TicketStatus.Open }
  ];

  getTickets(): Ticket[] {
    return this.tickets;
  }

  addTicket(newTicket: Ticket): void {
    this.tickets.push(newTicket);
  }

  completeTicket(ticket: Ticket): void {
    console.log('Sending ticket: ' + ticket.id + ' - ' + ticket.title);
    console.log('Ticket ' + ticket.id + ' - ' + ticket.title + ' confirmed');
    ticket.status = TicketStatus.Completed;
  }

  reopenTicket(ticket: Ticket): void {
    console.log('Sending ticket: ' + ticket.id + ' - ' + ticket.title);
    console.log('Ticket ' + ticket.id + ' - ' + ticket.title + ' reopened');
    ticket.status = TicketStatus.Open;
  }
}