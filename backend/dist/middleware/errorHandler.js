import { CustomError } from '../errors/CustomError.js';
const errorHandler = (err, _req, res, _next) => {
    // Выводим настоящую ошибку в терминал
    console.error('ERROR:', err);
    console.error('STACK:', err.stack);
    if (err instanceof CustomError) {
        res.status(err.statusCode).json({
            message: err.message,
        });
        return;
    }
    res.status(500).json({
        message: 'Server error',
    });
};
export default errorHandler;
//# sourceMappingURL=errorHandler.js.map