const path = require('path');
const express = require('express');
const { trouverUtilisateur } = require('./db');

const app = express();
app.disable('x-powered-by');

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/users/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ erreur: 'id invalide' });
  }
  const utilisateur = await trouverUtilisateur(id);
  if (!utilisateur) {
    return res.status(404).json({ erreur: 'utilisateur introuvable' });
  }
  return res.json(utilisateur);
});

// Identifiants codés en dur : traités à l'Atelier 3
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'alice@test.com' && password === 'secret123') {
    return res.json({ message: 'Bienvenue Alice' });
  }
  return res.status(401).json({ erreur: 'identifiants invalides' });
});

module.exports = app;
