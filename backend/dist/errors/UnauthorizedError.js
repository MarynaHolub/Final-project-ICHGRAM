import { CustomError } from "./CustomError.js";
export class UnauthorizedError extends CustomError {
    constructor(message = 'Unauthorized') {
        super(message, 401);
    }
}
//# sourceMappingURL=UnauthorizedError.js.map