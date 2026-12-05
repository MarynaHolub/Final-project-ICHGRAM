import jwt from 'jsonwebtoken';
import { CustomError } from '../errors/CustomError.js';
// JWT secret
const JWT_SECRET = process.env.JWT_SECRET;
export function authMiddleware(req, res, next) {
    if (!JWT_SECRET) {
        next(new Error('JWT_SECRET is not defined'));
        return;
    }
    const token = req.cookies?.token; // берём токен из cookie, которую устанавливаем при входе
    if (!token) {
        next(new CustomError('Unauthorized', 401));
        return;
    }
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        // Check JWT payload
        if (typeof decoded === 'string' || typeof decoded.id !== 'string') {
            next(new CustomError('Invalid token', 401));
            return;
        }
        req.user = {
            id: decoded.id,
        };
        next();
    }
    catch {
        next(new CustomError('Invalid or expired token', 401));
    }
}
//# sourceMappingURL=authMiddleware.js.map