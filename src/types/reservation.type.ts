export interface Reservation {
    id: string;
    userId: string;
    bedroomId: string;
    startDate: Date;
    endDate: Date;
    nbClients: number;
    totalPrice: number;
    transactionId: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateReservationRequest {
    userId: string;
    bedroomId: string;
    startDate: Date;
    endDate: Date;
    nbClients: number;
    totalPrice: number;
    
}

export interface ReservationSplite {
    reservationId: string;
    startDate: Date;
    endDate: Date;
    idBefore: string;
    idAfter: string;
}