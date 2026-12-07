export class AppError extends Error {
    public readonly statusCode: number;

    constructor(message: string, statusCode: number = 500) {
        super(message);
        this.statusCode = statusCode;
        this.name =this.constructor.name;
            // Mantiene el stack trace limpio en TypeScript/Node
            Object.setPrototypeOf(this, new.target.prototype);
        Error.captureStackTrace(this);

    }
} 

export class NotFoundError extends AppError{
    constructor(message:string="Resource not found"){
        super(message,404)
    }
}
export class BadRequestError extends AppError{
    constructor(message:string="Bad request "){
        super(message,400)
    }
}
