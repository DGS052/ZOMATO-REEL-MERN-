require('dotenv').config();
const url = process.env.MONGODB_URL || "";
console.log("URL Prefix:", url.substring(0, 20));
