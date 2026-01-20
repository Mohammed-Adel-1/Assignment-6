import { Router } from "express";
import { createOrUpdtaeUser, createUser, getUserByEmail, getUserById } from "./user.service.js";
const userRouter = Router();



userRouter.post("/signup", createUser);

userRouter.put("/:id", createOrUpdtaeUser);

userRouter.get("/by-email", getUserByEmail);

userRouter.get("/:id", getUserById);


export default userRouter;