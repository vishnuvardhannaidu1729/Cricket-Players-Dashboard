import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function EditPlayerDetails({ players, setPlayers }) {
  console.log("editPlayerDetails")
  const location = useLocation();
  const navigate = useNavigate();

  const { player, index } = location.state || {};

  const [name, setEditName] = useState('');
  const [age, setEditAge] = useState('');
  const [role, setEditRole] = useState('');

  useEffect(() => {
    if (player) {
      setEditName(player.name);
      setEditAge(player.age);
      setEditRole(player.role);
    }
  }, [player]);
function handleEditSubmit(e) {

    e.preventDefault();

    axios.put(

        `http://localhost:5000/api/cricketPlayers/update/${player._id}`,

        {
            name,
            age,
            role
        }

    )

    .then((res) => {

        const updatedPlayers = players.map((p) =>

            p._id === player._id
            ? res.data.message
            : p

        );

        setPlayers(updatedPlayers);

        navigate('/');

    })

    .catch((err) => {

        console.log(err);

    });

}

  return (
    <form onSubmit={handleEditSubmit}>
      <Card style={{ height: '30vh', width: '30vw', padding: '20px' }}>

        <input placeholder="Name of the Player" value={name} onChange={(e) => setEditName(e.target.value)} /><br />
        <input placeholder="Age of the Player" value={age} onChange={(e) => setEditAge(e.target.value)} /><br />
        <input placeholder="Role of the Player" value={role} onChange={(e) => setEditRole(e.target.value)} /><br />

        <Button type='submit'>Update Player</Button>

      </Card>
    </form>
  );
}

export default EditPlayerDetails;    