import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout";
import Dashboard from "./pages/dashboard/Dashboard";
import Taches from "./pages/tasks/tache";
import Finance from "./pages/finance/finance";
import Etude from "./pages/etude/etude";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="taches" element={<Taches />} />
          <Route path="finances" element={<Finance />} />
          <Route path="etudes" element={<Etude />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
