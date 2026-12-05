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
//# sourceMappingURL=user.controller.js.map