export interface Ticket {
    id: number,
    title: string,
    complexity: string,
    status: TicketStatus
}

export enum TicketStatus {
    Open = 'Open',
    Completed = 'Completed'
}