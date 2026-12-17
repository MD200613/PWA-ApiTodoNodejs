import strict from "node:assert/strict";
import { ReservationRepository } from "../repositories/reservation.repository";
import { CreateReservationRequest, Reservation, ReservationSplite } from "../types/reservation.type";
import { v4 as uuidv4 } from 'uuid';
import { BadRequest } from "../errors/BadRequest";
import { BedroomRepository } from "../repositories/bedroom.repository";
import { UserRepository } from "../repositories/user.repository";
import { TransactionResponse } from "../types/transaction.types";
import { userRoles } from "../db/schema";

const reservationRepository = new ReservationRepository();
const bedroomRepository = new BedroomRepository();
const userRepository = new UserRepository();
export class ReservationService {
    

    async getAllReservations(): Promise<Reservation[]> {
        return await reservationRepository.getAllReservations();
    }

    async getUserReservation(userId: string): Promise<Reservation[]> {
        return await reservationRepository.getReservationByUser(userId);
    }

    async createReservation(data: CreateReservationRequest): Promise<Reservation | null> {
        

        const now = new Date();
        const resStart = new Date(data.startDate);
        const resEnd = new Date(data.endDate);
        const nbDays = (resEnd.getTime() - resStart.getTime()) / (1000 * 60 * 60 * 24);
        const bedroom = await bedroomRepository.findById(data.bedroomId);
        const user = await userRepository.findById(data.userId);

        if (!user)
            throw new BadRequest("Ce client n'existe pas");
        if (!bedroom)
            throw new BadRequest("Cette chambre n'existe pas");
        if (new Date(data.startDate) < now)
            throw new BadRequest("La date de début de votre réservation est déjà passée, prendre la date actuelle ou future");
        if (new Date(data.endDate) < new Date(data.startDate))
            throw new BadRequest("La date de fin de votre réservation doit être plus tard que la date de début de réservation");
        if (data.nbClients < 1 || data.nbClients > bedroom.nbMaxClients)
            throw new BadRequest("Le nombre de personnes pour la réservation est invalide. Veuillez vérifier si le chiffre est invalide ou si le nombre de clients est supérieur à la capacité maximale de la chambre")
        if ((await reservationRepository.getReservationsByDates(bedroom.id, resStart, resEnd)).length > 0)
            throw new BadRequest("La réservation est impossible dû à l'insisponibilité de la chambre durant certains moments de cette réservation")

        // const bankClientConnexion = await fetch("https://banque.maximlevesque.com/api/auth/login", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify({
        //         "email": "",
        //         "password": ""  
        //     })
        // })

        // const transaction = await fetch("https://banque.maximlevesque.com/api/transactions/payment", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json",
        //         "Authorization": `Bearer ${token}`,
        //         "x-app-id": process.env.BANK_APP_ID,
        //         "x-client-id": process.env.BANK_CLIENT_ID
        //     },
        //     body: JSON.stringify({
        //         "amount": bedroom.price * nbDays,
        //         "description": "Réservation de la chambre " + bedroom.bedroomNumber
        //     })
        // })

        // const transactionBody = await transaction.json() as TransactionResponse;

        const reservation = {
            id: uuidv4(),
            userId: data.userId,
            bedroomId: data.bedroomId,
            startDate: resStart,
            endDate: resEnd,
            nbClients: data.nbClients,
            totalPrice: bedroom.price * nbDays,
            transactionId: "ddfdcdcdcdc",
            status: "pending",
            createdAt: now,
            updatedAt: now
        }
        return await reservationRepository.createReservation(reservation);
    }

    async createReservationForQuadrivago(data: CreateReservationRequest): Promise<Reservation | null> {
        const bedroomRepository = new BedroomRepository();

        const now = new Date();
        const resStart = new Date(data.startDate);
        const resEnd = new Date(data.endDate);
        const nbDays = (resEnd.getTime() - resStart.getTime()) / (1000 * 60 * 60 * 24);
        const bedroom = await bedroomRepository.findById(data.bedroomId);

        if (!bedroom)
            throw new BadRequest("Cette chambre n'existe pas");
        if (new Date(data.startDate) < now)
            throw new BadRequest("La date de début de votre réservation est déjà passée, prendre la date actuelle ou future");
        if (new Date(data.endDate) < new Date(data.startDate))
            throw new BadRequest("La date de fin de votre réservation doit être plus tard que la date de début de réservation");
        if (data.nbClients < 1 || data.nbClients > bedroom.nbMaxClients)
            throw new BadRequest("Le nombre de personnes pour la réservation est invalide. Veuillez vérifier si le chiffre est invalide ou si le nombre de clients est supérieur à la capacité maximale de la chambre")
        if ((await reservationRepository.getReservationsByDates(bedroom.id, resStart, resEnd)).length > 0)
            throw new BadRequest("La réservation est impossible dû à l'insisponibilité de la chambre durant certains moments de cette réservation")

        // const bankClientConnexion = await fetch("https://banque.maximlevesque.com/api/auth/login", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify({
        //         "email": "",
        //         "password": ""  
        //     })
        // })

        // const transaction = await fetch("https://banque.maximlevesque.com/api/transactions/payment", {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json",
        //         "Authorization": `Bearer ${token}`,
        //         "x-app-id": process.env.BANK_APP_ID,
        //         "x-client-id": process.env.BANK_CLIENT_ID
        //     },
        //     body: JSON.stringify({
        //         "amount": bedroom.price * nbDays,
        //         "description": "Réservation de la chambre " + bedroom.bedroomNumber
        //     })
        // })

        // const transactionBody = await transaction.json() as TransactionResponse;

        const reservation = {
            id: uuidv4(),
            userId: "537ef0c7-ab08-47ea-bc41-91422999ce0d",
            bedroomId: data.bedroomId,
            startDate: resStart,
            endDate: resEnd,
            nbClients: data.nbClients,
            totalPrice: bedroom.price * nbDays - (bedroom.price * nbDays * 0.1),
            transactionId: "ddfdcdcdcdc",
            status: "pending",
            createdAt: now,
            updatedAt: now
        }
        return await reservationRepository.createReservation(reservation);
    }

    async splitReservation(data: ReservationSplite): Promise<Reservation[] | null> {
        const now = new Date();

        const quadrivagoUser = await userRepository.findByEmail("Quadrivago.gmail.com");

        if(!quadrivagoUser)
            throw new BadRequest("Problème avec l'utilisateur Quadrivago");

        const actualReservation = await reservationRepository.findById(data.reservationId);
        
        if(!actualReservation)
            throw new BadRequest("Veuillez entrer un id de chambre valide");

        if(!await reservationRepository.deleteReservation(actualReservation.id))
            throw new BadRequest("Erreur lors de la suppression de la réservation principale");
        
        const reservedBedroom = await bedroomRepository.findById(actualReservation.bedroomId);

        if(!reservedBedroom)
            throw new BadRequest("Erreur lors de la récupération de la chambre");

        const resFirstStart = new Date(actualReservation.startDate);
        const resFirstEnd = new Date(data.startDate);
        const nbDaysResFirst = (resFirstEnd.getTime() - resFirstStart.getTime()) / (1000 * 60 * 60 * 24);

        const firstReservation = {
            id: data.idBefore,
            userId: quadrivagoUser.id,
            bedroomId: actualReservation.bedroomId,
            startDate: resFirstStart,
            endDate: resFirstEnd,
            nbClients: actualReservation.nbClients,
            totalPrice: reservedBedroom.price * nbDaysResFirst - (reservedBedroom.price * nbDaysResFirst * 0.1),
            transactionId: "ddfdcdcdcdc",
            status: "pending",
            createdAt: now,
            updatedAt: now
        } 

        const resLastStart = new Date(data.endDate);
        const resLastEnd = new Date(actualReservation.endDate);
        const nbDaysResLast = (resLastEnd.getTime() - resLastStart.getTime()) / (1000 * 60 * 60 * 24);

        const lastReservation = {
            id: data.idAfter,
            userId: quadrivagoUser.id,
            bedroomId: actualReservation.bedroomId,
            startDate: resLastStart,
            endDate: resLastEnd,
            nbClients: actualReservation.nbClients,
            totalPrice: reservedBedroom.price * nbDaysResLast - (reservedBedroom.price * nbDaysResLast * 0.1),
            transactionId: "ddfdcdcdcdc",
            status: "pending",
            createdAt: now,
            updatedAt: now
        } 

        const resMiddleStart = new Date(data.startDate);
        const resMiddleEnd = new Date(data.endDate);
        const nbDaysResMiddle = (resMiddleEnd.getTime() - resMiddleStart.getTime()) / (1000 * 60 * 60 * 24);

        const middleReservation = {
            id: uuidv4(),
            userId: quadrivagoUser.id,
            bedroomId: actualReservation.bedroomId,
            startDate: resMiddleStart,
            endDate: resMiddleEnd,
            nbClients: actualReservation.nbClients,
            totalPrice: reservedBedroom.price * nbDaysResMiddle - (reservedBedroom.price * nbDaysResMiddle * 0.1),
            transactionId: "ddfdcdcdcdc",
            status: "pending",
            createdAt: now,
            updatedAt: now
        }

        return await reservationRepository.splitReservation(firstReservation, middleReservation, lastReservation)
    }
}