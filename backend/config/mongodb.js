import mongoose from "mongoose";

const connectDB = async () => {
    mongoose.connection.on("connected", () => {
        console.log("DB Connected");
        console.log("Database:", mongoose.connection.name);
        console.log("Host:", mongoose.connection.host);
    });

    await mongoose.connect(process.env.MONGODB_URI);
};

export default connectDB;