require('dotenv').config();

const secret = process.env.JWT_SECRET;
console.log("Checking JWT_SECRET...");
if (!secret) {
    console.error("FAILURE: JWT_SECRET is missing from .env file");
} else {
    console.log("SUCCESS: JWT_SECRET found. Length:", secret.length);
}
process.exit(0);
