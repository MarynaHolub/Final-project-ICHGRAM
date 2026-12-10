import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { CustomError } from '../errors/CustomError.js';
import { generateDownloadUrl } from '../services/uploadService.js';
// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN ||
    '1d');
const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000;
// Generate JWT
const generateToken = (userId) => {
    if (!JWT_SECRET) {
        throw new Error('JWT_SECRET is not defined');
    }
    return jwt.sign({ id: userId }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });
};
// REGISTER
export async function register(req, res, next) {
    try {
        const { name, username, email, password } = req.body ?? {};
        // Validate request body
        if (typeof name !== 'string' ||
            !name.trim() ||
            typeof username !== 'string' ||
            !username.trim() ||
            typeof email !== 'string' ||
            !email.trim() ||
            typeof password !== 'string' ||
            !password) {
            next(new CustomError('Fields name, username, email and password are required', 400));
            return;
        }
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedUsername = username.trim().toLowerCase();
        // Check existing user
        const existingUser = await User.findOne({
            $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
        });
        if (existingUser) {
            res.status(409).json({
                message: 'Email or username already exists',
            });
            return;
        }
        // Create user
        const user = await User.create({
            name: name.trim(),
            username: normalizedUsername,
            email: normalizedEmail,
            password,
        });
        const publicUser = {
            _id: user._id.toString(),
            name: user.name,
            username: user.username,
            email: user.email,
        };
        res.status(201).json({
            message: 'User successfully created',
            user: publicUser,
        });
    }
    catch (error) {
        console.error(error);
        // Duplicate key error
        if (typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === 11000) {
            // res.status(409).json({message: 'Email or username already exists',});
            next(new CustomError('Email or username already exists', 409));
            return;
        }
        // res.status(500).json({message: 'Registration error',});
        next(error instanceof Error ? error : new Error('Registration error'));
    }
}
// LOGIN
export async function login(req, res, next) {
    try {
        const { login, password } = req.body ?? {};
        // Validate request body
        if (typeof login !== 'string' ||
            !login.trim() ||
            typeof password !== 'string' ||
            !password) {
            next(new CustomError('Login and password are required', 400));
            return;
        }
        const normalizedLogin = login.trim().toLowerCase();
        // Find user by email or username
        const existingUser = await User.findOne({
            $or: [{ email: normalizedLogin }, { username: normalizedLogin }],
        }).select('+password');
        if (!existingUser) {
            next(new CustomError('Invalid login or password', 401));
            return;
        }
        // Compare passwords
        const isMatch = await existingUser.comparePassword(password);
        if (!isMatch) {
            next(new CustomError('Invalid login or password', 401));
            return;
        }
        // Generate token
        const token = generateToken(existingUser._id.toString());
        res.cookie('token', token, {
            httpOnly: true, // httpOnly: true — JavaScript не может прочитать JWT
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax', // ограничивает отправку cookie при межсайтовых запросах
            maxAge: COOKIE_MAX_AGE,
            path: '/',
        });
        const publicUser = {
            _id: existingUser._id.toString(),
            name: existingUser.name,
            username: existingUser.username,
            email: existingUser.email,
            avatar: existingUser.avatar
                ? await generateDownloadUrl(existingUser.avatar)
                : '',
            bio: existingUser.bio,
            website: existingUser.website,
        };
        res.status(200).json({
            message: 'Login successful',
            // token,
            user: publicUser,
        });
    }
    catch (error) {
        console.error(error);
        next(error instanceof Error ? error : new Error('Login error'));
    }
}
// GET /api/auth/me — восстановление пользователя после перезагрузки страницы
export async function getCurrentUser(req, res, next) {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            next(new CustomError('User not found', 404));
            return;
        }
        const publicUser = {
            _id: user._id.toString(),
            name: user.name,
            username: user.username,
            email: user.email,
            avatar: user.avatar ? await generateDownloadUrl(user.avatar) : '',
            bio: user.bio,
            website: user.website,
        };
        res.status(200).json({
            user: publicUser,
        });
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to get current user'));
    }
}
// POST /api/auth/logout
export function logout(req, res) {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
    });
    res.status(200).json({
        message: 'Logout successful',
    });
}
// E11000 — это специальный код ошибки MongoDB, который означает Duplicate Key Error (ошибка дублирования уникального значения).
// User.findOne()	Заранее проверяет, существует ли пользователь
// E11000	Защищает от дублирования при одновременных запросах
// Ситуация	- Что используем
// Известная бизнес-ошибка (409, 404, 401)	- next(new CustomError(...))
// Неожиданная ошибка -	next(error) и проверка типа, как у нас:  next(error instanceof Error ? error : new Error('Registration error'));
// Без централизованного обработчика	res.status().json()
// sameSite: 'lax'
// - Открыл /profile внутри ICHgram — cookie отправляется.
// - Обновил страницу — cookie отправляется.
// - Перешёл на ICHgram по обычной ссылке с другого сайта методом GET — при определённых условиях cookie тоже отправляется.
// - Сторонний сайт пытается отправить POST-запрос от имени пользователя — при lax cookie обычно не отправляется.
// Последний пункт важен для защиты от CSRF-атак
//# sourceMappingURL=auth.controller.js.map