import mongoose from 'mongoose';

export default async function ConenctDB() {
    try {
        await mongoose.connect("");
        if (mongoose.connection)
            console.log("Connected");
    } catch (error) {
        console.log(error)
    }

}
