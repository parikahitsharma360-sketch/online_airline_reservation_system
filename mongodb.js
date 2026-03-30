const mongoose = require("mongoose");
const MONGODB_URI = "mongodb: / localHost: 27017/";

const connectMongodb = async () => {

    try {
        await mongoose.connect(MONGODB_URI);
        console.log("mongodb connect sucessfully..");

    } catch(err) {
        console.log("mongodb connection error:", err);
        process.exit(1);
    }
};

connectMongodb();