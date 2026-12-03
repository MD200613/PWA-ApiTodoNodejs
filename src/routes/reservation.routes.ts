import { Router } from 'express';
import { BedRommController } from '../controllers/bedroom.controller';
import { ConnectionMiddleware } from '../middleware/connection.middleware';
import { AdminMiddleware } from '../middleware/admin.middleware';
import { ReservationController } from '../controllers/reservation.controller';
import { Connection } from 'mysql2';

export const createReservationRoutes = (): Router => {
  
  const reservationController = new ReservationController();
  
  const router = Router();

  router.get('/getAll', reservationController.getAllReservations);

  router.post('/create', reservationController.createBedroom);

  return router;
};