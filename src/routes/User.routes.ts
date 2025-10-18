import { Router } from 'express';
import { UserController } from '../controllers/User.controller';

const router = Router();

router.route('/')
    .post(UserController.createUser)
    .get(UserController.getUsers);

router.route('/:id')
    .get(UserController.getUser)
    .put(UserController.updateUser)
    .delete(UserController.deleteUser);

export default router;