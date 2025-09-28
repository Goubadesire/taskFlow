// routes/tacheRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../configs/db');

// ➝ GET toutes les tache
router.get('/', (req, res) => {
  db.query("SELECT * FROM tache", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}); 

// ➝ POST une tache
router.post('/', (req, res) => {
  const { type, description, statut ,date} = req.body;

  const sql = "INSERT INTO tache (type, descritpion, statut ,date) VALUES (?, ?, ?, ?)";
  db.query(sql, [type, description, statut ,date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Tache ajoutée", id: result.insertId });
  });
});

// ➝ DELETE une tache par id
router.delete('/:id', (req, res) =>{
  const { id } = req.params
  const sql = "DELETE FROM tache WHERE id = ?"

  db.query(sql, [id], (err, result) =>{
    if(err) return res.status(500).json({err: err.message});
    if(result.affectedRows === 0){
      return res.status(404).json({ error: "Tache non trouvée" });
    }
    res.status(200).json({ message: "Tache supprimée" });
  })
})

// PATCH /api/taches/:id
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { completed } = req.body; // true ou false
  db.query("UPDATE tache SET completed = ? WHERE id = ?", [completed, id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});


module.exports = router;



