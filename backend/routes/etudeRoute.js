// routes/matiereRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../configs/db');

// ➝ GET toutes les matières
router.get('/', (req, res) => {
  db.query("SELECT * FROM matiere", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// ➝ POST une matière
router.post('/', (req, res) => {
  const { nom, coefficient } = req.body;

  const sql = "INSERT INTO matiere (nom, coefficient) VALUES (?, ?)";
  db.query(sql, [nom, coefficient], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Matière ajoutée", id: result.insertId });
  });
});

// ➝ DELETE une matière par id
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM matiere WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ err: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Matière non trouvée" });
    }
    res.status(200).json({ message: "Matière supprimée" });
  });
});


// ========== PARTIE NOTES ==========

// ➝ POST une note dans une matière
router.post('/:id/notes', (req, res) => {
  const { id } = req.params; // id de la matière
  const { note } = req.body;

  const sql = "INSERT INTO notes (matiere_id, note) VALUES (?, ?)";
  db.query(sql, [id, note], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Note ajoutée", id: result.insertId });
  });
});

// ➝ GET toutes les notes d’une matière + moyenne
router.get('/:id/notes', (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM notes WHERE matiere_id = ?";
  
  db.query(sql, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });

    if (rows.length === 0) {
      return res.json({ notes: [], moyenne: 0 });
    }

    const moyenne = rows.reduce((acc, n) => acc + Number(n.note), 0) / rows.length;
    res.json({ notes: rows, moyenne: moyenne.toFixed(2) });
  });
});


module.exports = router;
