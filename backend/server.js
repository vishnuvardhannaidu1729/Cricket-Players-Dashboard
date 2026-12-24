const express = require('express')
const cors = require('cors')
const app = express()
const connectDB = require("./config/config.js")
const playerRouter = require("./routes/routes.js")

app.use(express.json());
app.use(cors());

app.use("/api/cricketPlayers", playerRouter)
 
const port = 5000;
app.listen(port, () => {
    console.log('server is listening')
})

connectDB();