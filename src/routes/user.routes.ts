import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { ConnectionMiddleware } from '../middleware/connection.middleware';

export const createUserRoutes = () : Router => {
    const userController = new UserController();

    const router = Router();

    //Routes liées au connexion utilisateur
    router.post('/register', userController.registerUser);
    router.post('/login', userController.connectUser);
    router.post('/logout', userController.logout);

    //Routes de récupération de données utilisateur
    router.get('/me', ConnectionMiddleware, userController.me);
    router.post('/findById', ConnectionMiddleware, userController.findById);

    return router;
}