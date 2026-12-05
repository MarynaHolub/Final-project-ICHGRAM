import { CustomError } from "./CustomError.js";
export class NotFoundError extends CustomError {
    constructor(message = 'Resource not found') {
        super(message, 404);
    }
}
// message попадает через super(message, 404) в конструктор в NotFounder потом в родитель CustomError super() потом в объект Error в свойство message => error.message
// при поиске пользователя Если не передать сообщение: return next(new NotFoundError()) - "message": "Ресурс не найден"
//# sourceMappingURL=NotFoundError.js.map