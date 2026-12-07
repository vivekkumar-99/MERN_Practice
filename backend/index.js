const express = require("express")
const app = express()
require("dotenv").config()
const connectDB = require("./DB/userData.js")

// middleware 

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

//routes

const router = require("./routes/userRoutes.js")

app.use("/api/users", router)

const startServer = async () => {
    try {
        await connectDB();
        app.listen(process.env.PORT || 8200, () => {
            console.log("Server is Running", process.env.PORT)
        })
    } catch (error) {
        console.log("server Startup Error", error.message)
        process.exit(1)
    }
}

startServer()

