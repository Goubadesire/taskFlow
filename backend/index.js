const express = require('express')
const cors = require('cors')
const financeRoute = require('./routes/financeRoute')
const tacheRoute = require('./routes/taskRoute')
const etudeRoute = require('./routes/etudeRoute')


const app = express()
const port = process.env.PORT || 5001

// Middleware
app.use(cors());
app.use(express.json()); 

// Routes de transaction
app.use('/api/transactions', financeRoute);

// Routes de tache
app.use('/api/taches', tacheRoute)

// Routes pour matières
app.use('/api/matieres', etudeRoute)


// Lancer serveur
app.listen(port, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${port}`);
});
