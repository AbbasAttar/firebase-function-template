// use mongoose to connect to database
import enviroment from "@/config/enviroment";
import mongoose from "mongoose";
const { DB_URL } = enviroment;

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;
