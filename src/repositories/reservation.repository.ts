import { and, eq, gt, lt } from "drizzle-orm";
import { bedroomTypes, reservations } from "../db/schema";
import { Reservation } from "../types/reservation.type";
import { db } from '../db/connection';
import { start } from "node:repl";
import { UserRepository } from "./user.repository";
import { v4 as uuidv4 } from 'uuid';
import { realtimeTopic } from "drizzle-orm/supabase";

export class ReservationRepository {

    userRepository = new UserRepository();

    async findById(id: string): Promise<Reservation | null> {
        const result = await db.select().from(reservations).where(eq(reservations.id, id)).limit(1);
        return result.length > 0 ? this.mapToReservation(result[0]) : null;
    }
    //liste des reservations

    async getAllReservations(): Promise<Reservation[]> {
        const result = await db.select().from(reservations);
        if (!result)
            throw new Error("Erreur lors de l'obtention de la liste des réservations");

        return result.map(this.mapToReservation);
    }

    async getReservationsByDates(bedroomId: string, startDate: Date, endDate: Date): Promise<Reservation[]> {
        const result = await db.select().from(reservations).where(and(eq(reservations.bedroomId, bedroomId), lt(reservations.startDate, endDate), gt(reservations.endDate, startDate)));
        return result.map(this.mapToReservation);
    }

    async getReservationByUser(userId: string): Promise<Reservation[]> {
        const result = await db.select().from(reservations).where(eq(reservations.userId, userId));
        return result.map(this.mapToReservation);
    }

    async createReservation(reservation: Reservation): Promise<Reservation> {
        await db.insert(reservations).values(reservation);

        const result = await this.findById(reservation.id);
        if (!result)
            throw new Error('Failed to create reservation');
        return result;
    }

    async splitReservation(firstReservation: Reservation, middleReservation: Reservation, lastReservation: Reservation): Promise<Reservation[]> {
        const resultFirst = await this.createReservation(firstReservation);
        const resultMiddle = await this.createReservation(middleReservation);
        const resultLast = await this.createReservation(lastReservation);

        if (!resultFirst || !resultMiddle || !resultLast)
            throw new Error('Failed to create reservation');

        return [firstReservation, middleReservation, lastReservation];
    }

    async deleteReservation(id: string): Promise<boolean> {
        await db.delete(reservations).where(eq(reservations.id, id));

        const reservation = await this.findById(id);

        return reservation === null;
    }

    //liste des reservations par utilisateur

    private mapToReservation(row: any): Reservation {
        return {
            id: row.id,
            userId: row.userId,
            bedroomId: row.bedroomId,
            startDate: row.startDate,
            endDate: row.endDate,
            nbClients: row.nbClients,
            transactionId: row.transactionId,
            status: row.status,
            totalPrice: row.totalPrice,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt
        }

    }
}