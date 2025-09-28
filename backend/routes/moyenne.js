// ➝ GET résultats : moyennes par matière + moyenne générale
router.get('/resultats', (req, res) => {
  const sql = "SELECT * FROM matiere"; // récupère toutes les matières

  db.query(sql, (err, matieres) => {
    if (err) return res.status(500).json({ error: err.message });

    let totalCoef = 0;
    let sommeCoefMoyenne = 0;

    // calcul de la moyenne générale pondérée
    const matieresAvecMoyenne = matieres.map(m => {
      const moyenne = Number(m.moyenne) || 0;
      const coefficient = Number(m.coefficient) || 1;

      totalCoef += coefficient;
      sommeCoefMoyenne += moyenne * coefficient;

      return {
        id: m.id,
        nom: m.nom,
        coefficient,
        moyenne
      };
    });

    const moyenneGenerale = totalCoef > 0 ? (sommeCoefMoyenne / totalCoef).toFixed(2) : 0;

    res.json({
      matieres: matieresAvecMoyenne,
      moyenneGenerale
    });
  });
});

module.exports = router;