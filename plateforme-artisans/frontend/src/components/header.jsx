import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../services/api";

const Header = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  return (
    <header className="bg-primary text-white p-3">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="text-white fs-3">
          Région Auvergne-Rhône-Alpes
        </Link>
        <nav>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/categorie/${cat.id}`}
              className="text-white mx-2"
            >
              {cat.nom}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCategories, searchArtisans } from "../services/api";

const Header = () => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchTerm.trim() === "") return;
    
    // Redirige vers la page ArtisansList avec query param
    navigate(`/artisans?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <header className="bg-primary text-white p-3">
      <div className="container d-flex justify-content-between align-items-center flex-wrap">
        <Link to="/" className="text-white fs-3 mb-2">
          Région Auvergne-Rhône-Alpes
        </Link>

        {/* Menu catégories */}
        <nav className="mb-2">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/categorie/${cat.id}`}
              className="text-white mx-2"
            >
              {cat.nom}
            </Link>
          ))}
        </nav>

        {/* Barre de recherche */}
        <form onSubmit={handleSearch} className="d-flex">
          <label htmlFor="search" className="visually-hidden">
            Rechercher un artisan
          </label>
          <input
            id="search"
            type="text"
            placeholder="Rechercher un artisan"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control me-2"
            aria-label="Rechercher un artisan"
          />
          <button type="submit" className="btn btn-light">
            Rechercher
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;

<form onSubmit={handleSearch} className="d-flex">
  <label htmlFor="search" className="visually-hidden">
    Rechercher un artisan
  </label>
  <input
    id="search"
    type="text"
    placeholder="Rechercher un artisan"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="form-control me-2"
    aria-label="Rechercher un artisan"
  />
  <button type="submit" className="btn btn-light">
    Rechercher
  </button>
</form>

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCategories } from "../services/api";

const Header = () => {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => { getCategories().then(setCategories); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    navigate(`/artisans?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <header className="bg-primary text-white p-3">
      <div className="container d-flex justify-content-between align-items-center flex-wrap">
        <Link to="/" className="text-white fs-3 mb-2">Région Auvergne-Rhône-Alpes</Link>
        <nav className="mb-2">
          {categories.map(cat => (
            <Link key={cat.id} to={`/categorie/${cat.id}`} className="text-white mx-2">{cat.nom}</Link>
          ))}
        </nav>
        <form onSubmit={handleSearch} className="d-flex">
          <label htmlFor="search" className="visually-hidden">Rechercher un artisan</label>
          <input
            id="search"
            type="text"
            placeholder="Rechercher un artisan"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="form-control me-2"
          />
          <button type="submit" className="btn btn-light">Rechercher</button>
        </form>
      </div>
    </header>
  );
};

export default Header;
