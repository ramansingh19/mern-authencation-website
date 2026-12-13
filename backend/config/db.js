
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // Get current environment
        const environment = process.env.NODE_ENV || "development";

        // Select database URL based on environment
        const mongoURI =
            process.env.MONGO_URI ||
            (environment === "production"
                ? process.env.MONGO_URI_PROD
                : process.env.MONGO_URI_DEV);

        // Check if database URL exists
        if (!mongoURI) {
            throw new Error(
                `MongoDB URI is missing for ${environment} environment`
            );
        }

        // Connect to MongoDB
        await mongoose.connect(mongoURI);

        console.log(
            `MongoDB connected successfully (${environment})`
        );

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
