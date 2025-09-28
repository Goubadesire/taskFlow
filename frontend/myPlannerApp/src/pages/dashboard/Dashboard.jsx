import { useState, useEffect } from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement
);

export default function Dashboard() {
  const [taches, setTaches] = useState([]);
  const [transaction, setBudgets] = useState([]);
  const [matieres, setMatieres] = useState([]);
  const [moyenneGenerale, setMoyenneGenerale] = useState(0);

  // Récupération des tâches
  useEffect(() => {
    fetch("http://localhost:5001/api/taches")
      .then((res) => res.json())
      .then((data) => setTaches(data))
      .catch((err) => console.error("Erreur récupération taches:", err));
  }, []);

  // Statistiques tâches
  const totalTaches = taches.length;
  const tachesEnCours = taches.filter((t) => !t.completed).length;
  const tachesTerminees = taches.filter((t) => t.completed).length;

  // Récupération du budget
  useEffect(() => {
    fetch("http://localhost:5001/api/transactions")
      .then((res) => res.json())
      .then((data) => setBudgets(data))
      .catch((err) => console.error("Erreur récupération budgets:", err));
  }, []);

  // Calculs des totaux
  const totalRevenu = transaction
    .filter((t) => t.type === "revenu")
    .reduce((acc, curr) => acc + Number(curr.montant), 0);

  const totalDepense = transaction
    .filter((t) => t.type === "depense")
    .reduce((acc, curr) => acc + Number(curr.montant), 0);

  const soldeActuel = totalRevenu - totalDepense;

  // Récupération des matières et calcul de la moyenne générale
  useEffect(() => {
    fetch("http://localhost:5001/api/matieres")
      .then((res) => res.json())
      .then(async (data) => {
        setMatieres(data);

        let totalPoints = 0;
        let totalCoeff = 0;

        for (const mat of data) {
          const resNotes = await fetch(`http://localhost:5001/api/matieres/${mat.id}/notes`);
          const { moyenne } = await resNotes.json();
          totalPoints += moyenne * mat.coefficient;
          totalCoeff += mat.coefficient;
        }

        if (totalCoeff > 0) setMoyenneGenerale((totalPoints / totalCoeff).toFixed(2));
      })
      .catch((err) => console.error(err));
  }, []);

  // ---------------- GRAPH DATA ----------------
  const budgetData = {
    labels: ["Revenu", "Dépenses", "Solde"],
    datasets: [
      {
        label: "Budget",
        data: [totalRevenu, totalDepense, soldeActuel],
        backgroundColor: ["#16a34a", "#dc2626", "#2563eb"],
      },
    ],
  };

  const tachesData = {
    labels: ["Terminées", "En cours", "Total"],
    datasets: [
      {
        label: "Tâches",
        data: [tachesTerminees, tachesEnCours, totalTaches],
        backgroundColor: ["#16a34a", "#dc2626", "#2563eb"],
      },
    ],
  };

  const moyenneData = {
    labels: ["Moyenne actuelle", "Reste pour 20"],
    datasets: [
      {
        label: "Moyenne",
        data: [moyenneGenerale, 20 - moyenneGenerale],
        backgroundColor: ["#2563eb", "#e5e7eb"],
      },
    ],
  };

  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Cards Totaux */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-4">
        <div className="card bg-green-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-green-700">Budget total</h2>
          <p className="text-2xl font-bold text-green-900">{soldeActuel}</p>
        </div>

        <div className="card bg-red-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-red-700">Tâches en cours</h2>
          <p className="text-2xl font-bold text-red-900">{tachesEnCours}</p>
        </div>

        <div className="card bg-blue-100 shadow-lg p-6 text-center">
          <h2 className="text-lg font-semibold text-blue-700">Moyenne générale</h2>
          <p className="text-2xl font-bold text-blue-900">{moyenneGenerale}/20</p>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
        <div className="card bg-white shadow-lg p-6 md:col-span-1">
          <h2 className="text-lg font-semibold mb-4">Statistiques Budget</h2>
          <Bar data={budgetData} />
        </div>

        <div className="card bg-white shadow-lg p-6 md:col-span-1">
          <h2 className="text-lg font-semibold mb-4">Évolution des Tâches</h2>
          <div className="w-64 h-64 mx-auto">
            <Doughnut data={tachesData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="card bg-white shadow-lg p-6 md:col-span-1">
          <h2 className="text-lg font-semibold mb-4">Moyenne Générale</h2>
          <div className="w-64 h-64 mx-auto">
            <Doughnut data={moyenneData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </>
  );
}
