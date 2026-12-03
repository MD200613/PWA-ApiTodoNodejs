export interface Reservation {
    id: string;
    userId: string;
    bedroomId: string;
    startAt: Date;
    endAt: Date;
    nbClients: number;
    totalPrice: number;
    createdAt: Date;
    UpdatedAt: Date;

    
    //transactionId: string;
    //status: string
}