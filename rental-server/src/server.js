import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import http from "node:http";
import connectDB from "./config/db.js";







const PORT = process.env.PORT

const start = async() => {
    await connectDB()
    const server = http.createServer(app)
    server.listen(PORT , ()=> console.log(`server is running ${PORT}`))
}


start();




// .catch((error) => {
//     console.error("server startup error", error.message);
//     process.exit(1);
// })