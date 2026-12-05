import { CustomError } from "./CustomError";
export class ConflictError extends CustomError {
    constructor(message = 'Resource already exists') {
        super(message, 409);
    }
}
//# sourceMappingURL=ConflictError.js.map