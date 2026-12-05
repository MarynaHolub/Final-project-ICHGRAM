import { body, validationResult } from 'express-validator';
// Registration validation
export const registerValidation = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 2, max: 50 })
        .withMessage('Name must be between 2 and 50 characters'),
    body('username')
        .trim()
        .notEmpty()
        .withMessage('Username is required')
        .isLength({ min: 3, max: 20 })
        .withMessage('Username must be between 3 and 20 characters')
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can contain only letters, numbers and underscores'),
    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please enter a valid email')
        .normalizeEmail(),
    body('password')
        .isString()
        .withMessage('Password must be a string')
        .isLength({ min: 8 })
        .withMessage('Password must contain at least 8 characters')
        .custom((password) => {
        if (Buffer.byteLength(password, 'utf8') > 72) {
            throw new Error('Password must not exceed 72 bytes');
        }
        return true;
    }),
];
// Login validation
export const loginValidation = [
    body('login')
        .isString()
        .withMessage('Login must be a string')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('Login is required'),
    body('password')
        .isString()
        .withMessage('Password must be a string')
        .bail()
        .notEmpty()
        .withMessage('Password is required'),
];
// Check validation results
export const validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        res.status(400).json({
            message: 'Validation failed',
            errors: errors.array().map((error) => ({
                field: error.type === 'field' ? error.path : 'unknown',
                message: error.msg,
            })),
        });
        return;
    }
    next();
};
// name	2–50 символов
// username	3–20 символов, буквы, цифры, _
// email	Корректный формат
// password	Минимум 8 символов, максимум 72 байта
// login — email или username
// password — обязательная строка
// password при login	Обязательное поле
// Важно: проверки в middleware не заменяют проверки уникальности в MongoDB. Они решают разные задачи.
// E11000 — это специальный код ошибки MongoDB, который означает Duplicate Key Error (ошибка дублирования уникального значения).
// User.findOne()	Заранее проверяет, существует ли пользователь
// E11000	Защищает от дублирования при одновременных запросах
//# sourceMappingURL=validateAuth.js.map