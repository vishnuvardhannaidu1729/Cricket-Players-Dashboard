import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AddPlayerDetails from './AddPlayerDetails';
import './App.css';
import EditPlayerDetails from './EditPlayerDetails';
import ButtonAppBar from './Navbar';
import PlayerDetails from './PlayerDetails';

function App() {

  const [players,setPlayers] = useState([]);

  return (
    <Router>
      <ButtonAppBar />

      <Routes>
        <Route path="/" element={<PlayerDetails players={players} setPlayers={setPlayers} />} />
        <Route path="/AddPlayerDetails" element={<AddPlayerDetails setPlayers={setPlayers} />} />
        <Route path="/EditPlayerDetails" element={<EditPlayerDetails players={players} setPlayers={setPlayers} />} />
      </Routes>
    </Router>
  );
}

export default App;