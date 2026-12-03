import { ReservationRepository } from "../repositories/reservation.repository";
import { Reservation } from "../types/reservation.type";

const reservationRepository = new ReservationRepository();

export class ReservationService {
    async getAllReservations(): Promise<Reservation[]> {
        return await reservationRepository.getAllReservations();
    }
}