import express from 'express';
import {
    registerUser,
    getUserByemail,
    getUserbyId,
    getUsers,
    loginUser
} from '../controller/userController.js';

const router = express.Router();

// public routes

router.post('/register', registerUser);
router.get('/email/:email', getUserByemail);
router.get('/id/:id', getUserbyId);
router.get('/', getUsers);
router.post('/login', loginUser);

export default router;