import { useState, useEffect } from "react";

export default function Etudes() {
  const [matieres, setMatieres] = useState([]);
  const [nomMatiere, setNomMatiere] = useState("");
  const [coeffMatiere, setCoeffMatiere] = useState(1);
  const [noteMatiere, setNoteMatiere] = useState("");
  const [matiereSelectionnee, setMatiereSelectionnee] = useState(null);

  // Récupération des matières et notes
  useEffect(() => {
    fetch("http://localhost:5001/api/matieres")
      .then(res => res.json())
      .then(data => {
        setMatieres(data);
        data.forEach(m => {
          fetch(`http://localhost:5001/api/matieres/${m.id}/notes`)
            .then(res => res.json())
            .then(notesData => {
              setMatieres(prev => prev.map(mat =>
                mat.id === m.id ? { ...mat, notes: notesData.notes } : mat
              ));
            });
        });
      })
      .catch(err => console.error(err));
  }, []);

  // Ajouter une matière
  const handleAddMatiere = () => {
    if (!nomMatiere || !coeffMatiere) return alert("Remplir tous les champs");

    fetch("http://localhost:5001/api/matieres", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom: nomMatiere, coefficient: coeffMatiere }),
    })
      .then(res => res.json())
      .then(() => {
        setNomMatiere("");
        setCoeffMatiere(1);
        return fetch("http://localhost:5001/api/matieres");
      })
      .then(res => res.json())
      .then(data => setMatieres(data))
      .catch(err => console.error(err));
  };

  // Ajouter une note
  const handleAddNote = () => {
    if (!matiereSelectionnee || !noteMatiere) return alert("Remplir tous les champs");

    fetch(`http://localhost:5001/api/matieres/${matiereSelectionnee}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ note: Number(noteMatiere) }),
    })
      .then(res => res.json())
      .then(() => {
        setNoteMatiere("");
        fetch(`http://localhost:5001/api/matieres/${matiereSelectionnee}/notes`)
          .then(res => res.json())
          .then(notesData => {
            setMatieres(prev => prev.map(mat =>
              mat.id === matiereSelectionnee ? { ...mat, notes: notesData.notes } : mat
            ));
          });
        setMatiereSelectionnee(null);
      })
      .catch(err => console.error(err));
  };

  // Calcul de la moyenne d'une matière
  const calculerMoyenneMatiere = (mat) => {
    if (!mat.notes || mat.notes.length === 0) return 0;
    const somme = mat.notes.reduce((acc, n) => acc + Number(n.note), 0);
    return (somme / mat.notes.length).toFixed(2);
  };

  // Calcul de la moyenne générale
  const moyenneGenerale = () => {
    if (matieres.length === 0) return 0;
    let totalNotes = 0;
    let totalCoeff = 0;
    matieres.forEach(mat => {
      const coeff = mat.coefficient || 1;
      const moyenne = calculerMoyenneMatiere(mat);
      totalNotes += moyenne * coeff;
      totalCoeff += coeff;
    });
    return (totalNotes / totalCoeff).toFixed(2);
  };

  return (
    <div className="p-6 w-full max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Études</h1>

      {/* Moyenne générale */}
      <div className="mb-4 p-4 bg-base-200 rounded-lg shadow text-center font-semibold">
        Moyenne générale : {moyenneGenerale()}
      </div>

      {/* Bouton Ajouter Matière */}
      <label htmlFor="add-matiere-modal" className="btn btn-primary mb-4">
        Ajouter matière
      </label>

      {/* Modal Matière */}
      <input type="checkbox" id="add-matiere-modal" className="modal-toggle" />
      <div className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Ajouter une matière</h3>
          <input
            type="text"
            placeholder="Nom de la matière"
            className="input input-bordered w-full my-2"
            value={nomMatiere}
            name="nom"
            onChange={(e) => setNomMatiere(e.target.value)}
          />
          <input
            type="number"
            placeholder="Coefficient"
            className="input input-bordered w-full my-2"
            value={coeffMatiere}
            name="coefficient"
            onChange={(e) => setCoeffMatiere(Number(e.target.value))}
          />
          <div className="modal-action">
            <button className="btn btn-success" onClick={handleAddMatiere}>
              Ajouter
            </button>
            <label htmlFor="add-matiere-modal" className="btn btn-error">
              Annuler
            </label>
          </div>
        </div>
      </div>

      {/* Liste des matières */}
      <ul className="flex flex-col gap-4 mb-6">
        {matieres.map((m) => (
          <li key={m.id} className="flex flex-col p-4 bg-base-100 rounded-lg shadow">
            <div className="flex justify-between items-center">
              <span>{m.nom} (Coeff: {m.coefficient})</span>
              <label
                htmlFor="add-note-modal"
                className="btn btn-sm btn-primary"
                onClick={() => setMatiereSelectionnee(m.id)}
              >
                Ajouter note
              </label>
            </div>

            {/* Notes sous la matière */}
            {m.notes && m.notes.length > 0 && (
              <ul className="mt-2 ml-4 flex flex-col gap-1">
                {m.notes.map((n) => (
                  <li key={n.id} className="text-gray-700">
                    Note : {n.note}
                  </li>
                ))}
              </ul>
            )}

            {/* Moyenne de la matière */}
            <div className="mt-2 ml-4 font-semibold">
              Moyenne matière : {calculerMoyenneMatiere(m)}
            </div>
          </li>
        ))}
      </ul>

      {/* Modal Note */}
      <input type="checkbox" id="add-note-modal" className="modal-toggle" />
      <div className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Ajouter une note</h3>
          <input
            type="number"
            placeholder="Note"
            className="input input-bordered w-full my-2"
            value={noteMatiere}
            name="note"
            onChange={(e) => setNoteMatiere(e.target.value)}
          />
          <div className="modal-action">
            <button className="btn btn-success" onClick={handleAddNote}>
              Ajouter
            </button>
            <label htmlFor="add-note-modal" className="btn btn-error">
              Annuler
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
