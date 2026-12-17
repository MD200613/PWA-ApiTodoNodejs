import { Router } from 'express';
import { BedRommController } from '../controllers/bedroom.controller';
import { ConnectionMiddleware } from '../middleware/connection.middleware';
import { AdminMiddleware } from '../middleware/admin.middleware';
import { AppIdClientIdMiddleware } from '../middleware/AppIdClientIdVerification.middleware';

export const createBedroomRoutes = (): Router => {
  
  const bedroomController = new BedRommController();
  
  const router = Router();

  //Routes de récupération de chambres
  router.get('/getAll', bedroomController.getAllBedrooms);
  router.post('/getAllAvailable', bedroomController.getAllAvailableBedroom);
  router.post('/getAllAvailableByType', bedroomController.getAllAvailableBedroomByType);
  router.post('/getAllAvailableForQuadrivago', AppIdClientIdMiddleware, bedroomController.getAllAvailableBedroom);
  router.post('/getAllByType', bedroomController.getBedroomsByType);

  //Route de création de chambres
  router.post('/create', ConnectionMiddleware, AdminMiddleware, bedroomController.createBedroom);

  //Routes de récupération de catégories liées à la chambre
  router.get('/getBedroomTypes', bedroomController.getAllBedroomTypes);
  router.get('/getBedroomType', bedroomController.getBedroomType);
  router.get('/getBedTypes', bedroomController.getAllBedTypes);

  return router;
};