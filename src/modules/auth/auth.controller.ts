import type { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service.js";
import { LoginSchema, RegisterSchema } from "./auth.schema.js";
type AuthServiceType = typeof authService;
export class AuthController {
    constructor(private authServiceType: AuthServiceType) {

    }
    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const data = LoginSchema.parse(req.body)
            const { access, refresh } = await this.authServiceType.login(data);
            return res.status(200).json({ success: true, message: "Login ok",token:access})
        } catch (error) {
            next(error)
        }
    }
    async register(req: Request, res: Response, next: NextFunction) {
        try {

            const data = RegisterSchema.parse(req.body);
            const response = await this.authServiceType.register(data);
            return res.status(201).json({ success: true, message: "Register ok", data: response });
        } catch (error) {
            next(error)
        }

    }
}
export const authController = new AuthController(authService);