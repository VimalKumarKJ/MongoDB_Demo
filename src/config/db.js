import mongoose from "mongoose";
import { Note } from "../models/note.model.js";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Mongodb connected!")

        //ensure indexes are applied in schema
        Note.syncIndexes();
        console.log("Indexes synced");
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}