import strict from "node:assert/strict";
import { ReservationRepository } from "../repositories/reservation.repository";
import { CreateReservationRequest, Reservation } from "../types/reservation.type";
import { v4 as uuidv4 } from 'uuid';

const reservationRepository = new ReservationRepository();

export class ReservationService {
    async getAllReservations(): Promise<Reservation[]> {
        return await reservationRepository.getAllReservations();
    }

    async createReservation(data: CreateReservationRequest): Promise<Reservation | null> {
        const now = new Date();
        const reservation = {
            id: uuidv4(),
            userId: data.userId,
            bedroomId: data.bedroomId,
            startAt: new Date(data.startAt),
            endAt: new Date(data.endAt),
            nbClients: data.nbClients,
            totalPrice: data.totalPrice,
            createdAt: now,
            updatedAt: now
        }
        return await reservationRepository.createReservation(reservation);
    }
}