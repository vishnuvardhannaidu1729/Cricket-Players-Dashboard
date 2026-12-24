const player = require("../model/model.js");


const createPlayer = async (req,res) => {
      try{
        const data = req.body;

        const user = await new player(data).save()

         res.status(200).json({message : user})
      }

     catch(err){
        res.status(500).json({
            message: err.message
        });

}}


const getPlayer = async (req,res) => {
      try{
        const data = await player.find();
        res.status(200).json({message : data})
      }

       catch(err){
        res.status(500).json({
            message: err.message
        });

}}


const updatePlayer = async (req,res) => {

      try{
        const data = await player.findByIdAndUpdate(
            req.params.id, 
            req.body,
            { returnDocument: "after" }
             
        )
        res.status(200).json({message : data})
      }
 
      catch(err){
        res.status(500).json({
            message: err.message
        });
      }

}


const deletePlayer = async (req,res) => {

      try{
        const data = await player.findByIdAndDelete(
            req.params.id    
        )

         res.status(200).json({message : data})
      }
 
      catch(err){
        res.status(500).json({
            message: err.message
        });
      }

}

module.exports = {
   createPlayer:createPlayer,
   getPlayer:getPlayer,
   updatePlayer:updatePlayer,
   deletePlayer:deletePlayer
};