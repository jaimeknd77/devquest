import { Component } from '@angular/core';
import { Ticket } from '../../models/ticket.model';
import { TicketService } from '../../services/ticket.service';
import { TicketCard } from '../ticket-card/ticket-card';

@Component({
  selector: 'app-ticket-list',
  imports: [TicketCard],
  providers: [TicketService],
  templateUrl: './ticket-list.html',
  styleUrl: './ticket-list.css',
})
export class TicketList {
  
  tickets: Ticket[];
  ticketService: TicketService;

  constructor(ticketService: TicketService) {
    this.ticketService = ticketService;
    this.tickets = ticketService.getTickets();
  }

  handleComplete(ticket: Ticket): void {
    this.ticketService.completeTicket(ticket);
  }

  handleReopen(ticket: Ticket): void {
    this.ticketService.reopenTicket(ticket);
  }
}
