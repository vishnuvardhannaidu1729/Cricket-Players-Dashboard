const express = require("express");

const playerRouter = express.Router();

const {createPlayer,getPlayer,updatePlayer,deletePlayer} = require('../controller/controller.js');

//post
playerRouter.post("/post", createPlayer);

//get
playerRouter.get("/get", getPlayer);

//update
playerRouter.put("/update/:id", updatePlayer);

//delete
playerRouter.delete("/delete/:id", deletePlayer);


module.exports = playerRouter;