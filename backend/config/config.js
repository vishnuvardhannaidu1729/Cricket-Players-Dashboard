const mongoose = require('mongoose')
require("dotenv").config();

const url = process.env.URL;

const connectDB = async () => {
    try{
        await mongoose.connect(url);
        console.log("mongoDB is connected")
    }

    catch(err){
        console.log(err)
    }
}


module.exports = connectDB














