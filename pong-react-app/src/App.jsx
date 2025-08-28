import React, { useState } from 'react';
import Scoreboard from './components/Scoreboard';
import GameCanvas from './components/GameCanvas';
import './styles/App.css';

function App() {
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);

  return (
    <div className="App">
      <Scoreboard player1Score={player1Score} player2Score={player2Score} />
      <div className="game-area">
        <GameCanvas setPlayer1Score={setPlayer1Score} setPlayer2Score={setPlayer2Score} />
        <div className="controls-box">
          <h3>Controles</h3>
          <p><strong>Jugador 1:</strong> W, S</p>
          <p><strong>Jugador 2:</strong> Flechas del teclado</p>
        </div>
      </div>
    </div>
  );
}

export default App;
