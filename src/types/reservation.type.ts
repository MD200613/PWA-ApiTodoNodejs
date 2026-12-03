export interface Reservation {
    id: string;
    userId: string;
    bedroomId: string;
    startAt: Date;
    endAt: Date;
    nbClients: number;
    totalPrice: number;
    createdAt: Date;
    updatedAt: Date;


    //transactionId: string;
    //status: string
}

export interface CreateReservationRequest {
    userId: string;
    bedroomId: string;
    startAt: Date;
    endAt: Date;
    nbClients: number;
    totalPrice: number;
}