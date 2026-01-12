import mongoose from 'mongoose';

export async function ConnectDB(): Promise<void> {
    try {
        const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/products';

        await mongoose.connect(mongoUri);

        console.log('Connected to MongoDB successfully');
    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
        throw error;
    }
}