import { eq } from "drizzle-orm";
import { bedroomTypes, reservations } from "../db/schema";
import { Reservation } from "../types/reservation.type";
import { db } from '../db/connection';

export class ReservationRepository {
    //liste des reservations

    async getAllReservations(): Promise<Reservation[]> {
        const result = await db.select().from(reservations);
        if (!result)
            throw new Error("Erreur lors de l'obtention de la liste des réservations");
        
        return result.map(this.mapToReservation);
    }

    //liste des reservations par utilisateur
    //ajouter une reservation

    private mapToReservation(row: any): Reservation {
        return {
            id: row.id,
            userId: row.userId,
            bedroomId: row.bedroomId,
            startAt: row.startAt,
            endAt: row.endAt,
            nbClients: row.nbClients,
            totalPrice: row.totalPrice,
            createdAt: row.createdAt,
            UpdatedAt: row.updatedAt
        }

    }
}