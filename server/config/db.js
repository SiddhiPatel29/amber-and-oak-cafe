const mongoose = require('mongoose');

async function connectDB() {
    if (!process.env.MONGO_URI) {
        console.error(
            'MONGO_URI is undefined. Check that server/.env exists and that ' + 'server.js is loading it from the correct path.'
        );
        process.exit(1);
    }
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully.');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    }
}

module.exports = connectDB;