import { CustomError } from '../errors/CustomError.js';
import { generateDownloadUrl } from '../services/uploadService.js';
import User from '../models/User.js';
import { deleteImage } from '../services/uploadService.js';
const toPublicUser = async (user) => ({
    _id: user._id.toString(),
    name: user.name,
    username: user.username,
    email: user.email,
    avatar: user.avatar ? await generateDownloadUrl(user.avatar) : '',
    bio: user.bio,
    website: user.website,
});
// getUsers
export async function getUsers(req, res, next) {
    try {
        const users = await User.find();
        const publicUsers = await Promise.all(users.map((user) => toPublicUser(user)));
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
        const publicUser = await toPublicUser(user);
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
        if (req.user?.id !== id) {
            throw new CustomError('Forbidden', 403);
        }
        if (typeof username !== 'string' || !username.trim()) {
            throw new CustomError('Username is required', 400);
        }
        if ((website !== undefined && typeof website !== 'string') ||
            (bio !== undefined && typeof bio !== 'string') ||
            (avatar !== undefined && typeof avatar !== 'string')) {
            throw new CustomError('Invalid profile data', 400);
        }
        const currentUser = await User.findById(id);
        if (!currentUser) {
            throw new CustomError('User not found', 404);
        }
        const oldAvatar = currentUser.avatar;
        const updateData = {
            username: username.trim(),
        };
        if (website !== undefined)
            updateData.website = website;
        if (bio !== undefined)
            updateData.bio = bio;
        if (avatar !== undefined) {
            const prefix = `avatars/${id}/`;
            const isValidAvatarKey = avatar.startsWith(prefix) &&
                /^avatars\/[^/]+\/[a-f0-9-]+\.(jpg|png|webp)$/i.test(avatar);
            if (!isValidAvatarKey) {
                throw new CustomError('Invalid avatar key', 400);
            }
            updateData.avatar = avatar;
        }
        const updatedUser = await User.findByIdAndUpdate(id, { $set: updateData }, {
            returnDocument: 'after',
            runValidators: true,
        });
        if (!updatedUser) {
            throw new CustomError('User not found', 404);
        }
        // Удаляем старый аватар только после успешного обновления MongoDB
        if (avatar && oldAvatar && oldAvatar !== avatar) {
            try {
                await deleteImage(oldAvatar);
            }
            catch (error) {
                console.error('Failed to delete old avatar from S3:', error);
            }
        }
        res.status(200).json(await toPublicUser(updatedUser));
    }
    catch (error) {
        next(error instanceof Error ? error : new Error('Failed to update user'));
    }
}
//# sourceMappingURL=user.controller.js.map