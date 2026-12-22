import app from "./app.js";
import http from "node:http";


const PORT = 5000

const start = () => {
    const server = http.createServer(app)
    server.listen(PORT , ()=> console.log(`server is running ${PORT}`))
}


start();




// .catch((error) => {
//     console.error("server startup error", error.message);
//     process.exit(1);
// })