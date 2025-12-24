import mongoose from "mongoose";


const connectDB = async (): Promise<void> => {

    try {
        await mongoose.connect(process.env.MONGO_URI as string)
        console.log("Mongo DB connected successfully");
    } catch (error) {
        console.log("Mongo DB connection failed", error);
        process.exit(1)
    }

}

export default connectDB;