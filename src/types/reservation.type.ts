export interface Reservation {
    id: string;
    userId: string;
    bedroomId: string;
    startAt: Date;
    endAt: Date;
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
    startAt: Date;
    endAt: Date;
    nbClients: number;
    totalPrice: number;
}