import e from 'express';
import mongoose from 'mongoose';

const connectDB = async () =>{
    const connections = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`mongodb connected: ${connections.connection.host}`)
}

export default connectDB;