//Grid imports
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

//Card imports
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

//axios
import axios from "axios";



//Card CSS
const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.1)' }}
  >
  </Box>
);

function PlayerDetails({players,setPlayers}){
    const navigate = useNavigate()

    // GET PLAYERS
    useEffect(() => {

        axios.get("http://localhost:5000/api/cricketPlayers/get")

        .then((res) => {

            setPlayers(res.data.message);

        })

        .catch((err) => {

            console.log(err);

        });

    }, []);

    
   function handleDelete(id){

    axios.delete(

        `http://localhost:5000/api/cricketPlayers/delete/${id}`

    )

    .then(() => {

        const updatedPlayers = players.filter(

            (player) => player._id !== id

        );

        setPlayers(updatedPlayers);

    })

    .catch((err) => {

        console.log(err);

    });

}
    
    return(
        <>
           <Box sx={{ width: '100%', minHeight: '80vh', p: 0 }}>
                <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
                    {players.map((player, index) => (
                    <Grid key={index} size={{ xs: 2, sm: 4, md: 3 }}>
                        
                            
                              <Card sx={{ minWidth: 250 , mb : 2}}>

                                <CardContent>
                                    <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 15 }}>
                                    Name : {player.name}
                                    </Typography>
                                    
                                    <Typography sx={{ color: 'text.secondary', mb: 1 }}>Age : {player.age} </Typography>
                                    <Typography variant="body2">
                                    
                                    Role : {player.role}
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button size="small" onClick = {() => handleDelete(player._id)}>Delete</Button>
                                    <Button size="small" 
                                            sx={{
                                              paddingLeft: '125px'
                                            }}
                                            onClick = {() => navigate('./EditPlayerDetails', {state: { player, index }})}
                                            >Edit</Button>
                                </CardActions>
                                
                              </Card>

                    
                        
                    </Grid>
                    ))}
               </Grid>
                    <Button size="large"  onClick = {() => navigate('./AddPlayerDetails')}>Add Player Details</Button>
          </Box>
        </>
    )
}

export default PlayerDetails;