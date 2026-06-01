import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Accueil from "./pages/Accueil";
import NouveauContrat from "./pages/NouveauContrat";
import ListeContrats from "./pages/ListeContrats";
import Notification from "./pages/Notification";
import EditContract from "./pages/EditContract";
import Contrat from "./pages/Contrat";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="/accueil" element={<Accueil />} />
          <Route path="/nouveau-contrat" element={<NouveauContrat />} />
          <Route path="/notification" element={<Notification />} />
          <Route path="/liste-contrats" element={<ListeContrats />} />
          <Route path="/modifier/:id" element={<EditContract />} />
          <Route path="/contrat/:id" element={<Contrat />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
