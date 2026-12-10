import mongoose from 'mongoose';
import User from './src/models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const clearAvatars = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL!);

    const result = await User.updateMany(
      {},
      { $set: { avatar: '' } },
    );

    console.log('Matched:', result.matchedCount);
    console.log('Modified:', result.modifiedCount);
  } catch (error) {
    console.error(error);
  } finally {
    await mongoose.disconnect();
  }
};

clearAvatars();