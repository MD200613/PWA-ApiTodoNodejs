import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { ConnectionMiddleware } from '../middleware/connection.middleware';

export const createUserRoutes = () : Router => {
    const userController = new UserController();

    const router = Router();

    router.post('/register', userController.registerUser);
    router.post('/login', userController.connectUser);
    router.post('/logout', userController.logout);

    router.get('/me', ConnectionMiddleware, userController.me);
    return router;
}