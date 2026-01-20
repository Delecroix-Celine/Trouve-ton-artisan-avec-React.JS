import { Routes, Route } from "react-router-dom";

import Home from "../components/home";
import ArtisansList from "../pages/ArtisansList";
import ArtisanDetail from "../pages/ArtisanDetail";
import NotFound from "../pages/NotFound";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categorie/:id" element={<ArtisansList />} />
      <Route path="/artisan/:id" element={<ArtisanDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default approuter;

import { Routes, Route } from "react-router-dom";

import Home from "../components/home";
import ArtisansList from "../pages/ArtisansList";
import ArtisanDetail from "../pages/ArtisanDetail";
import NotFound from "../pages/NotFound";

const approuter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/categorie/:id" element={<ArtisansList />} />
      <Route path="/artisan/:id" element={<ArtisanDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default approuter;
