import { CustomError } from '../errors/CustomError.js';
import User from '../models/User.js';
const toPublicUser = (user) => ({
    _id: user._id.toString(),
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    website: user.website,
});
// getUsers
export async function getUsers(req, res, next) {
    try {
        const users = await User.find();
        const publicUsers = users.map((user) => toPublicUser(user));
        res.status(200).json(publicUsers);
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to get users'));
    }
}
// getUserById
export async function getUserById(req, res, next) {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) {
            throw new CustomError('User not found', 404);
        }
        const publicUser = toPublicUser(user);
        res.status(200).json(publicUser);
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to get user'));
    }
}
// updateUser
export async function updateUser(req, res, next) {
    try {
        const { id } = req.params;
        const { username, website, bio, avatar } = req.body;
        // Проверяем, что пользователь изменяет свой профиль. Не позволяет редактировать чужой профиль
        if (req.user?.id !== id) {
            throw new CustomError('Forbidden', 403);
        }
        // Проверяем username
        if (typeof username !== 'string' || !username.trim()) {
            throw new CustomError('Username is required', 400);
        }
        // Проверяем остальные поля
        if ((website !== undefined && typeof website !== 'string') ||
            (bio !== undefined && typeof bio !== 'string') ||
            (avatar !== undefined && typeof avatar !== 'string')) {
            throw new CustomError('Invalid profile data', 400);
        }
        const updatedUser = await User.findByIdAndUpdate(id, {
            username: username.trim(),
            website,
            bio,
            avatar,
        }, {
            // new: true,
            returnDocument: 'after',
            runValidators: true, // Запускаем Mongoose-валидаторы
        });
        if (!updatedUser) {
            throw new CustomError('User not found', 404);
        }
        res.status(200).json(toPublicUser(updatedUser));
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to update user'));
    }
}
//# sourceMappingURL=user.controller.js.map