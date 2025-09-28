// routes/transactionRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../configs/db');

// ➝ GET toutes les transactions
router.get('/', (req, res) => {
  db.query("SELECT * FROM transactions", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
}); 

// ➝ POST une transaction
router.post('/', (req, res) => {
  const { type, montant, date} = req.body;

  const sql = "INSERT INTO transactions (type, montant, date) VALUES (?, ?, ?)";
  db.query(sql, [type, montant, date], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Transaction ajoutée", id: result.insertId });
  });
});

// ➝ DELETE une transaction par id
router.delete('/:id', (req, res) =>{
  const { id } = req.params
  const sql = "DELETE FROM transactions WHERE id = ?"

  db.query(sql, [id], (err, result) =>{
    if(err) return res.status(500).json({err: err.message});
    if(result.affectedRows === 0){
      return res.status(404).json({ error: "Transaction non trouvée" });
    }
    res.status(200).json({ message: "Transaction supprimée" });
  })
})

module.exports = router;



