import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
        console.log(`\n MongoDB connection Successful. Connection host: ${connectionInstance.connection.host}`);

    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }

}

export default connectDB;
