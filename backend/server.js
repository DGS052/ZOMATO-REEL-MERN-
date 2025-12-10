// start server
require('dotenv').config();
const app = require('./src/app');
const connectDB = require('./src/db/db')

connectDB()
    .then(() => {
        const port = process.env.PORT || 5000;
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`)
        })
    })
    .catch((err) => {
        console.log("MongoDB connection failed !!! ", err);
    })

// Force restart to connect to MongoDB