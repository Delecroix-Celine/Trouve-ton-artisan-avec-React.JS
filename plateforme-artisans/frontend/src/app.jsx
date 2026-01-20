import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main className="container mt-4">
        <AppRouter />
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

<BrowserRouter>
  <Header />
  <main className="container mt-4">
    <AppRouter />
  </main>
  <Footer />
</BrowserRouter>

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ArtisansList from "./pages/ArtisansList";
import ArtisanDetail from "./pages/ArtisanDetail";
import NotFound from "./pages/NotFound";
import LegalPage from "./pages/LegalPage";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categorie/:id" element={<ArtisansList />} />
        <Route path="/artisans" element={<ArtisansList />} />
        <Route path="/artisan/:id" element={<ArtisanDetail />} />
        <Route path="/legal/:page" element={<LegalPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
