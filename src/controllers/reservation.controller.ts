import { Request, Response, NextFunction } from 'express';
import { ReservationService } from "../services/reservation.service";
import { CreateReservationRequest, ReservationSplite } from '../types/reservation.type';

const reservationService = new ReservationService();

export class ReservationController {
    getAllReservations = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const reservations = await reservationService.getAllReservations();
            res.status(200).json(reservations);
        } catch (error) {
            next(error);
        }
    };

    getUserReservation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {

        const body = req.body;

        try {
            const reservations = await reservationService.getUserReservation(body.id);
            res.status(200).json(reservations);
        } catch (error) {
            next(error);
        }
    };

    createReservation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const reservationRequest: CreateReservationRequest = req.body;
        try {
            const reservation = await reservationService.createReservation(reservationRequest);
            res.status(201).json(reservation);
        } catch (error) {
            next(error);
        }
    };

    createReservationForQuadrivago = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const reservationRequest: CreateReservationRequest = req.body;
        try {
            const reservation = await reservationService.createReservationForQuadrivago(reservationRequest);
            res.status(201).json(reservation);
        } catch (error) {
            next(error);
        }
    };

    splitReservation = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        const reservationSplitRequest: ReservationSplite = req.body;
        try {
            const result = await reservationService.splitReservation(reservationSplitRequest);
            res.status(201).json(result);
        } catch (error) {
            next(error);
        }
    };
}