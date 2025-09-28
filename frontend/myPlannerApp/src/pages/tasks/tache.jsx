import { useState, useEffect } from 'react';
import Style from './tache.module.css';
import { IoTrashOutline } from "react-icons/io5";

export default function Tache() {
  const [openForm, setOpenForm] = useState(false);
  const [type, setType] = useState('code');
  const [description, setdescription] = useState('');
  const [date, setDate] = useState('');
  const [statut, setStatut] = useState('haut');
  const [transaction, setTransaction] = useState([]);

  // Fonction pour récupérer toutes les transactions
  const fetchTransactions = () => {
    fetch("http://localhost:5001/api/taches")
      .then(res => res.json())
      .then(data => setTransaction(data))
      .catch(err => console.error("Erreur récupération taches:", err));
  };

  // Chargement initial
  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') setType(value);
    if (name === 'description') setdescription(value);
    if (name === 'statut') setStatut(value);
    if (name === 'date') setDate(value);
  };

  // Soumission du formulaire
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!description || !statut || !type || !date) return alert("Veuillez remplir tous les champs");

    const newTache = { type, description, statut, date };

    fetch("http://localhost:5001/api/taches", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTache),
    })
      .then(res => res.json())
      .then(() => {
        fetchTransactions(); // récupère toutes les transactions après ajout
        setType('code');
        setdescription('');
        setStatut('haut');
        setDate('');
        setOpenForm(false);
      })
      .catch(err => console.error("Erreur d'envoi:", err));
  };

  // Supprimer une transaction
  const handleDelete = (id) => {
    fetch(`http://localhost:5001/api/taches/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error("Erreur suppression");
        fetchTransactions(); // récupère toutes les transactions après suppression
      })
      .catch(err => console.error(err));
  };

  const toggleComplete = (id) => {
  const tache = transaction.find(t => t.id === id);

  // Mise à jour côté front
  setTransaction(prev =>
    prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  );

  // Mise à jour côté backend
  fetch(`http://localhost:5001/api/taches/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !tache.completed })
  }).catch(err => console.error(err));
};


  // Statistiques pour les cartes
  const totalAccomplis = transaction.filter(t => t.completed).length;
  const totalEnCours = transaction.filter(t => !t.completed).length;
  const totalTaches = transaction.length;

  // Debug
  console.log("Tache dans le state:", transaction);

  return (
    <>
      <h1 className="text-2xl font-bold pb-4">Taches</h1>

      <header className="flex justify-between items-center mb-6">
        <button
          className="btn btn-primary btn-wide"
          onClick={() => setOpenForm(true)}
        >
          Ajouter une nouvelle tache
        </button>
      </header>

      {/* Formulaire */}
      <div className={`${"p-4 w-full"} ${Style.formcontainer} ${openForm ? Style.containerTcheOpen : ""}`}>
        <form
          className="flex flex-col gap-4 p-6 bg-base-100 rounded-lg shadow-md w-full max-w-2xl mx-auto"
          onSubmit={handleFormSubmit}
        >
          <div className="form-control w-full">
            <label className="label"><span className="label-text">Type de tache</span></label>
            <select
              className="select select-bordered w-full"
              name="type"
              value={type}
              onChange={handleChange}
            >
              <option value="code">Code</option>
              <option value="etude">Etude</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          <div className="form-control w-full">
            <label className="label"><span className="label-text">Description</span></label>
            <input
              type="text"
              placeholder="Entrez une petite description"
              className="input input-bordered w-full"
              name="description"
              value={description}
              onChange={handleChange}
            />
          </div>

          <div className="form-control w-full">
            <label className="label"><span className="label-text">Statut de la tache</span></label>
            <select
              className="select select-bordered w-full"
              name="statut"
              value={statut}
              onChange={handleChange}
            >
              <option value="haut">Haute</option>
              <option value="moyen">Moyenne</option>
              <option value="bas">Basse</option>
            </select>
          </div>

          <div className="form-control w-full">
            <label className="label"><span className="label-text">Date</span></label>
            <input
              type="date"
              className="input input-bordered w-full"
              name="date"
              value={date}
              onChange={handleChange}
            />
          </div>

          <div className="flex w-full justify-center gap-3 mt-4">
            <button type="submit" className="btn btn-success w-55">Ajouter</button>
            <button
              type="button"
              className="btn btn-error w-55"
              onClick={() => setOpenForm(false)}
            >
              Annuler
            </button>
          </div>
        </form>
      </div>

      {/* Cards Totaux */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-green-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-green-700">Tache accomplis</h2>
          <p className="text-2xl font-bold text-green-900">{totalAccomplis}</p>
        </div>

        <div className="card bg-red-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-red-700">Total en cours</h2>
          <p className="text-2xl font-bold text-red-900">{totalEnCours}</p>
        </div>

        <div className="card bg-blue-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-blue-700">Total des taches</h2>
          <p className="text-2xl font-bold text-blue-900">{totalTaches}</p>
        </div>
      </div>

      {/* Liste des tâches */}
      <div className="p-6 w-full max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Mes tâches</h2>

        <ul className="flex flex-col gap-4">
          {transaction.map((t) => (
            <li
              key={t.id}
              className={`flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg shadow w-full ${t.completed ? "bg-gray-200 line-through text-gray-500" : "bg-white"}`}
            >
              <div className="flex items-start md:items-center gap-4 w-full">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={t.completed || false}
                  onChange={() => toggleComplete(t.id)}
                  className="checkbox checkbox-primary mt-1 md:mt-0"
                />

                {/* Infos sur la tâche */}
                <div className="flex flex-col w-full gap-1">
                  <span className="font-semibold text-lg">Type: {t.type}</span>
                  <span className="text-lg">Description: {t.descritpion}</span>
                  <span className="text-md text-gray-700">Statut: {t.statut}</span>
                  <span className="text-md text-gray-500">Date: {t.date}</span>
                </div>
              </div>

              {/* Supprimer */}
              <button
                onClick={() => handleDelete(t.id)}
                className="btn btn-sm btn-error mt-3 md:mt-0"
              >
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
