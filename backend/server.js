const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000; // Utiliser un port différent de celui de React (3000)

app.use(cors());
app.use(express.json()); // Pour parser le JSON dans les requêtes

// Définition d'une route API simple
app.get('/api/status', (req, res) => {
  res.json({ status : 'Application active' });
});

app.listen(PORT, () => {
  console.log(`Le serveur écoute sur le port ${PORT}`);
});
