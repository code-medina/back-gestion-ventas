import { vi, describe, it, type Mocked } from "vitest";
import { AuthController } from "./auth.controller.js";
import type { Request, Response, NextFunction } from "express"
import type { authService } from "./auth.service.js";
describe("AuthController", () => {
    //mock service

    const authMockService: Mocked<typeof authService> = {
        login: vi.fn(),
        register: vi.fn()
    };
    const controller = new AuthController(authMockService);


    // Variables para req, res y next
    let req: Partial<Request>;
    let res: Partial<Response>;
    let next: NextFunction;

    beforeEach(() => {
        vi.clearAllMocks(); // Limpia llamadas anteriores entre tests

        req = { body: {} };
        res = {
            status: vi.fn().mockReturnThis(), // Permite encadenar res.status().json()
            json: vi.fn(),
        };
        next = vi.fn();
    });

    it("Login, debe responder Login ok y retornar token", async () => {

        //arrange
        req.body = { email: 'test@mail.com', password: '123456789' };
        authMockService.login.mockResolvedValue({ access: 'abc', refresh: "abcd" });

        //act
        await controller.login(req as Request, res as Response, next);
        expect(authMockService.login).toHaveBeenCalledWith(req.body);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({
            success: true,
            message: 'Login ok',
            token: "abc"
        });
        expect(next).not.toHaveBeenCalled();

    })
    it("Login, debe fallar por validacion  de tam de passoword", async () => {

        //arrange
        req.body = { email: 'test@mail.com', password: '1234' };

        //act
        await controller.login(req as Request, res as Response, next);

        //assert
        expect(authMockService.login).not.toHaveBeenCalledWith(req.body);

        expect(next).toHaveBeenCalled();

    })
    it("Login, debe fallar por error en acreditacion de user", async () => {

        //arrange
        req.body = { email: 'test@mail.com', password: '12345678' };
        const error = new Error('Credenciales inválidas');
        authMockService.login.mockRejectedValue(error)
        //act
        await controller.login(req as Request, res as Response, next);

        //assert
        expect(authMockService.login).toHaveBeenCalledWith(req.body);

        expect(next).toHaveBeenCalled();
        expect(next).toHaveBeenCalledWith(error);
        expect(res.status).not.toHaveBeenCalled();

    })

})