import { Router } from 'express';
import { ConnectionMiddleware } from '../middleware/connection.middleware';
import { AdminMiddleware } from '../middleware/admin.middleware';
import { ReservationController } from '../controllers/reservation.controller';

export const createReservationRoutes = (): Router => {

  const reservationController = new ReservationController();

  const router = Router();

  //Routes de récupération de réservations
  router.get('/getAll', ConnectionMiddleware, AdminMiddleware, reservationController.getAllReservations);



  //Route de création de réservation
  router.post('/create', ConnectionMiddleware, reservationController.createReservation);

  return router;
};