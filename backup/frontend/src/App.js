import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    // L'appel se fait vers "/api/message" et le proxy redirige vers "http://localhost:5000/api/message"
    axios.get(`${process.env.REACT_APP_API_URL}/api/status`)
      .then(response => setMessage(response.data.status))
      .catch(error => console.error(`Erreur lors de la récupération du message: ${error}`));
  }, []);

  return (
    <div className="App">
      <h1>{message}</h1>
    </div>
  );
}

export default App;
