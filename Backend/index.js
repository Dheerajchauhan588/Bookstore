import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
dotenv.config();
import userRoute from "./route/user.route.js";
const app = express();
app.use(express.json());

app.use(cors());

const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI;

// connect to MongoDB
const connectDB = async() => {
    try {
        await mongoose.connect(URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("Error:", error);
    }
};

connectDB();
// defining routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});