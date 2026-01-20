import { useEffect, useState } from "react";
import { getArtisans } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

const Home = () => {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    const fetchArtisans = async () => {
      const data = await getArtisans();
      // Choisir 3 artisans aléatoires pour “Artisans du mois”
      setArtisans(data.sort(() => 0.5 - Math.random()).slice(0, 3));
    };
    fetchArtisans();
  }, []);

  return (
    <div>
      {/* Section Comment trouver mon artisan ? */}
      <section className="mb-5">
        <h2>Comment trouver mon artisan ?</h2>
        <ol className="mt-3">
          <li>
            <strong>Choisir la catégorie</strong> dans le menu du site.
          </li>
          <li>
            <strong>Choisir un artisan</strong> parmi ceux proposés.
          </li>
          <li>
            <strong>Le contacter</strong> via le formulaire de contact.
          </li>
          <li>
            <strong>Attendre une réponse</strong> sous 48 heures.
          </li>
        </ol>
      </section>

      {/* Section Artisans du mois */}
      <section>
        <h2>Artisans du mois</h2>
        <div className="row mt-3">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="col-md-4 mb-3">
              <ArtisanCard artisan={artisan} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

import { Helmet } from "react-helmet";

const Home = () => {
  // ... le reste de ton code

  return (
    <>
      <Helmet>
        <title>Région Auvergne-Rhône-Alpes - Trouver un artisan</title>
        <meta
          name="description"
          content="Plateforme pour trouver facilement un artisan en Auvergne-Rhône-Alpes, consulter ses prestations et le contacter."
        />
      </Helmet>

      {/* Contenu de la page */}
    </>
  );
};

export default Home;

import { useEffect, useState } from "react";
import { getArtisans } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

const Home = () => {
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    // Récupérer tous les artisans et choisir 3 au hasard pour les artisans du mois
    getArtisans().then(data => {
      const shuffled = data.sort(() => 0.5 - Math.random());
      setArtisans(shuffled.slice(0, 3));
    });
  }, []);

  return (
    <div className="container mt-4">
      <section>
        <h2>Comment trouver mon artisan ?</h2>
        <ol>
          <li>Choisir la catégorie d’artisanat dans le menu</li>
          <li>Choisir un artisan</li>
          <li>Le contacter via le formulaire de contact</li>
          <li>Une réponse sera apportée sous 48h</li>
        </ol>
      </section>

      <section className="mt-5">
        <h2>Artisans du mois</h2>
        <div className="d-flex flex-wrap gap-3">
          {artisans.map(a => <ArtisanCard key={a.id} artisan={a} />)}
        </div>
      </section>
    </div>
  );
};

export default Home;
