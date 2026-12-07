import express, { Router, type NextFunction, type Request, type Response } from 'express';
import { authController } from "./auth.controller.js";

export const authRouter: Router = express.Router();
authRouter.post("/register", (req: Request, res: Response, next: NextFunction) => {
    authController.register(req, res, next);
})
authRouter.post("/login", (req: Request, res: Response, next: NextFunction) => {
    authController.login(req, res, next);
});