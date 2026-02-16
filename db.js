import mongoose from "mongoose";

async function connectDB() {
    try {
        mongoose.connect("mongodb://localhost:27017/ISC");
        console.log("Database Connected");
        
    } catch (err) {
        console.log("Error connecting db : ", err);
    }
}

export default connectDB;
