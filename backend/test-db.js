require('dotenv').config();
const mongoose = require('mongoose');

const url = process.env.MONGODB_URL;
console.log("Attempting to connect to:", url ? "URL found in .env" : "URL NOT FOUND in .env");

if (!url) {
    console.error("Error: MONGODB_URL is missing from .env file");
    process.exit(1);
}

mongoose.connect(url)
    .then(() => {
        console.log("SUCCESS: Connected to MongoDB!");
        process.exit(0);
    })
    .catch((err) => {
        console.error("FAILURE: Could not connect to MongoDB.");
        console.error(err);
        process.exit(1);
    });
