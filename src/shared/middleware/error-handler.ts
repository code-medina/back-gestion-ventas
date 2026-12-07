import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/custom.errors.js";
import { Prisma } from "../../generated/prisma/client.js"

export const errorHandler = (
    err: unknown,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            type: err.name,
        });
    }

    if (err instanceof ZodError) {
        const message = err.issues
            .map((e) => `${e.path.join('.')}: ${e.message}`)
            .join('. ');

        return res.status(400).json({
            success: false,
            message,
            type: err.name,
        });
    }

    if (
        err instanceof Prisma.PrismaClientKnownRequestError ||
        (typeof err === 'object' && err !== null && 'code' in err && String(err.code).startsWith('P'))
    ) {


        let statusCode = 400;
        let message = 'Error en la operación de base de datos';

        switch (err.code) {
            case 'P1000':
                statusCode = 500;
                message = 'Error de autenticación con la base de datos';
                break;
            case 'P1001':
                statusCode = 503;
                message = 'No se pudo conectar con el servidor de base de datos';
                break;
            case 'P2002':
                statusCode = 409;
                message = 'Ya existe un registro con ese valor';
                break;
            case 'P2005':
                message = 'El valor proporcionado no es válido';
                break;
            case 'P2013':
                message = 'Falta un campo requerido';
                break;
            case 'P2025':
                statusCode = 404;
                message = 'El registro solicitado no existe';
                break;
        }

        return res.status(statusCode).json({
            success: false,
            message,
            code: err.code,
            type: 'PrismaError',
        });
    }

    if (err instanceof Prisma.PrismaClientValidationError) {
        console.error('Prisma Validation Error:', err.message);

        return res.status(400).json({
            success: false,
            message: 'Datos inválidos para la consulta en base de datos',
            type: 'PrismaValidationError',
        });
    }

    console.error('Error inesperado:', err);
    return res.status(500).json({
        success: false,
        message: 'Internal server error',
    });
};
