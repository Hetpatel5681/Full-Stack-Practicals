import express from 'express';
import { loginUser, registerUser, getUser, updateUser } from '../controllers/userController.js';


const userRouter = express.Router()

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.get("/getuser", getUser);
userRouter.put("/update", updateUser);

export default userRouter;