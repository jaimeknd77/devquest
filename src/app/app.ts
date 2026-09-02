import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TicketList } from './features/tickets/components/ticket-list/ticket-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TicketList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'devquest';
}
