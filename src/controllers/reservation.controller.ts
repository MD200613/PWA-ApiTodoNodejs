import { Request, Response, NextFunction } from 'express';
import { ReservationService } from "../services/reservation.service";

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
}