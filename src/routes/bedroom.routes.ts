import { Router } from 'express';
import { BedRommController } from '../controllers/bedroom.controller';
import { ConnectionMiddleware } from '../middleware/connection.middleware';
import { AdminMiddleware } from '../middleware/admin.middleware';

export const createBedroomRoutes = (): Router => {
  
  const bedroomController = new BedRommController();
  
  const router = Router();

  router.get('/getAll', bedroomController.getAllBedrooms);
  router.post('/create', ConnectionMiddleware, AdminMiddleware, bedroomController.createBedroom);

  router.get('/getAllByType', bedroomController.getBedroomsByType);





  router.get('/getBedroomTypes', bedroomController.getAllBedroomTypes);
  
  router.get('/getBedTypes', bedroomController.getAllBedTypes);

  return router;
};