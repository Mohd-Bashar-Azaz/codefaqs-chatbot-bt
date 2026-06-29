import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDb connected successfully :${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection error :${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
