import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Ticket, TicketStatus } from '../../models/ticket.model';

@Component({
  selector: 'app-ticket-card',
  imports: [],
  templateUrl: './ticket-card.html',
  styleUrl: './ticket-card.css',
})
export class TicketCard {
  TicketStatus = TicketStatus;
  
  @Input() ticket!: Ticket

  @Output() complete = new EventEmitter<Ticket>();
  @Output() reopen = new EventEmitter<Ticket>();

  onComplete(): void {
    this.complete.emit(this.ticket);
  }

  onReopen(): void {
    this.reopen.emit(this.ticket);
  }
}
