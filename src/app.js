import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

export const app = express()

app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:"true",
    limit:"16kb"
    
}))

app.use(cookieParser())

import authRoutes from "./routes/auth.routes.js"
import categoryRoutes from "./routes/category.routes.js"
import serviceRoutes from "./routes/service.routes.js"
import bookingRoutes from "./routes/booking.routes.js"
import employesRoutes from "./routes/employes.routes.js"


app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/category", categoryRoutes)
app.use("/api/v1/services", serviceRoutes)
app.use("/api/v1/booking", bookingRoutes)
app.use("/api/v1/employes", employesRoutes)





