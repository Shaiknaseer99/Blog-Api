import mongoose from 'mongoose';

export const connectDB = async(mongoUri)=>{
    try{
        await mongoose.connect(mongoUri);
        console.log("connected to MongoDB successfully");
    }
    catch(err) {
        console.error("MongoDB connection Failed :" , err.message);
        process.exit(1);
    }
}