import express from "express"
import cors from "cors"

import ridesRoute from "./src/routes/rides-route.js"
import bookingRoute from "./src/routes/booking-route.js"

const port = 3000
const app = express();

app.use(express.json())

app.use(cors({
  origin: ["http://localhost:3000"],
  methods: ["GET","POST","PUT","PATCH","DELETE"],
  allowedHeaders: ["Content-Type","Authorization"],
  credentials: true,                 
}));

app.use("/api/rides", ridesRoute)
app.use("/api/bookings", bookingRoute)

app.get("/", (req, res) => {
    res.send("Say Hi! Mock Backend Jraa!!!")
})

app.listen(port, () => {
    console.log(`Backend Running on port ${port}`);
})