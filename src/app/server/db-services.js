import mongoose from "mongoose";
import "./models/User"; // Explicitly register User model


const DATABASE_NAME = "NEXTJS_APP_ROUTER";
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";

console.log("Mongo URI" , MONGO_URI)
// const MONGO_URI = "mongodb://localhost:27017/studying-next-app-router"
let cached = global.mongoose || {conn: null, promise: null};

let isConnected = false;


//Initial connection to DB
export const connectDB2 = async () => {
    if (isConnected) return;

    try {
        await mongoose.connect(MONGO_URI, {dbName: DATABASE_NAME, serverSelectionTimeoutMS: 5000});
        isConnected = true;
        // await createInitData();
        console.log("db connected by mongoose 222");
    } catch (e) {
        if (e.name === "MongoServerError" && e.code === 18) {
            console.error("Wrong credentials! \n***CHECK THE CREDENTIALS ON THE URI***");
           // alert("wwww");
            throw "Authentication error";
        }
        console.log("Error in mongoose connection 222\n", e);
        throw "error on mongoose";


    }
};


