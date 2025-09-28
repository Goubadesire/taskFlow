import { useState, useEffect } from 'react';
import Style from './finance.module.css';
import { IoTrashOutline } from "react-icons/io5";

export default function Finance() {
  const [openForm, setOpenForm] = useState(false);
  const [type, setType] = useState('depense');
  const [montant, setMontant] = useState('');
  const [date, setDate] = useState('');
  const [transaction, setTransaction] = useState([]);

  // Fonction pour récupérer toutes les transactions
  const fetchTransactions = () => {
    fetch("http://localhost:5001/api/transactions")
      .then(res => res.json())
      .then(data => setTransaction(data))
      .catch(err => console.error("Erreur récupération transactions:", err));
  };

  // Chargement initial
  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') setType(value);
    if (name === 'montant') setMontant(value);
    if (name === 'date') setDate(value);
  };

  // Soumission du formulaire
  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!montant || !date) return alert("Veuillez remplir tous les champs");

    const newTransaction = { type, montant: Number(montant), date };

    fetch("http://localhost:5001/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTransaction),
    })
      .then(res => res.json())
      .then(() => {
        fetchTransactions(); // 🔹 récupère toutes les transactions après ajout
        setType('depense');
        setMontant('');
        setDate('');
        setOpenForm(false);
      })
      .catch(err => console.error("Erreur d'envoi:", err));
  };

  // Supprimer une transaction
  const handleDelete = (id) => {
    fetch(`http://localhost:5001/api/transactions/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error("Erreur suppression");
        fetchTransactions(); // 🔹 récupère toutes les transactions après suppression
      })
      .catch(err => console.error(err));
  };

  // Calculs des totaux
  const totalRevenu = transaction
    .filter(t => t.type === "revenu")
    .reduce((acc, curr) => acc + Number(curr.montant), 0);

  const totalDepense = transaction
    .filter(t => t.type === "depense")
    .reduce((acc, curr) => acc + Number(curr.montant), 0);

  const soldeActuel = totalRevenu - totalDepense;

  // 🔹 debug (facultatif)
  console.log("Transactions dans le state:", transaction);

  return (
    <>
      <h1 className="text-2xl font-bold pb-4">Finance</h1>

      <header className="flex justify-between items-center mb-6">
        <button
          className="btn btn-primary btn-wide"
          onClick={() => setOpenForm(true)}
        >
          Ajouter une nouvelle transaction
        </button>
      </header>

      {/* Formulaire */}
      <div
        className={`${"p-4 w-full"} ${Style.formcontainer} ${
          openForm ? Style.containerTransactionOpen : ""
        }`}
      >
        <form
          className="flex flex-col gap-4 p-6 bg-base-100 rounded-lg shadow-md w-full max-w-2xl mx-auto"
          onSubmit={handleFormSubmit}
        >
          <div className="form-control w-full">
            <label className="label"><span className="label-text">Type de transaction</span></label>
            <select
              className="select select-bordered w-full"
              name="type"
              value={type}
              onChange={handleChange}
            >
              <option value="depense">Dépense</option>
              <option value="revenu">Revenu</option>
            </select>
          </div>

          <div className="form-control w-full">
            <label className="label"><span className="label-text">Montant</span></label>
            <input
              type="number"
              placeholder="Entrez le montant"
              className="input input-bordered w-full"
              name="montant"
              value={montant}
              onChange={handleChange}
            />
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
          <h2 className="text-lg font-semibold text-green-700">Total Revenus</h2>
          <p className="text-2xl font-bold text-green-900">{totalRevenu} FCFA</p>
        </div>

        <div className="card bg-red-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-red-700">Total Dépenses</h2>
          <p className="text-2xl font-bold text-red-900">{totalDepense} FCFA</p>
        </div>

        <div className="card bg-blue-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-blue-700">Solde Actuel</h2>
          <p className="text-2xl font-bold text-blue-900">{soldeActuel} FCFA</p>
        </div>
      </div>

      {/* Tableau transactions */}
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Montant</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {transaction.length > 0 ? (
              transaction.map((t, index) => (
                <tr key={t.id || index} className={index % 2 === 0 ? "bg-base-200" : ""}>
                  <td>{t.type}</td>
                  <td>{t.montant}</td>
                  <td>{t.date}</td>
                  <td>
                    <IoTrashOutline
                      style={{ cursor: "pointer" }}
                      size={20}
                      color="red"
                      onClick={() => handleDelete(t.id)}
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="4">Aucune transaction trouvée</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
