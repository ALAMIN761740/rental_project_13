import express from "express";
import cors from "cors"
import helmet from "helmet";
import morgan from "morgan";
import rateLimit  from "express-rate-limit";
import { errorMiddleware } from "./middlewares/error.middlewares.js";
import authRoutes from "./modules/auth/auth.routes.js";



const app = express()
app.use(helmet())
app.use(cors({
    origin: 'http://localhost:5173/'
}))
app.use(express.json({limit:'1mb'}))
app.use(morgan('dev'))
app.use('/api', rateLimit({windowMs: 15 * 60 * 1000, max: 300}))

app.get('/',(req, res)=>{
    res.json({
        success:true,
        message:"rentspace server is running"
    })
})

app.use('/api/auth', authRoutes)
app.use(errorMiddleware)

export default app 