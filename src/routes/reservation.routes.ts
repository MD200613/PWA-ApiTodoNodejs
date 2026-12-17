import { Router } from 'express';
import { ConnectionMiddleware } from '../middleware/connection.middleware';
import { AdminMiddleware } from '../middleware/admin.middleware';
import { ReservationController } from '../controllers/reservation.controller';
import { AppIdClientIdMiddleware } from '../middleware/AppIdClientIdVerification.middleware';

export const createReservationRoutes = (): Router => {

  const reservationController = new ReservationController();

  const router = Router();

  //Routes de récupération de réservations
  router.get('/getAll', ConnectionMiddleware, AdminMiddleware, reservationController.getAllReservations);
  router.post('/getUserReservations', ConnectionMiddleware, reservationController.getUserReservation);



  //Route de création de réservation
  router.post('/create', ConnectionMiddleware, reservationController.createReservation);
  router.post('/create/quadrivago', AppIdClientIdMiddleware, reservationController.createReservationForQuadrivago);


  router.post('/split', AppIdClientIdMiddleware, reservationController.splitReservation)
  return router;
};