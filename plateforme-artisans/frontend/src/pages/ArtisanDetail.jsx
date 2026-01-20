import ContactForm from "../components/ContactForm";

const ArtisanDetail = () => {
  return (
    <>
      <h1>Nom de l’artisan</h1>
      <ContactForm />
    </>
  );
};

export default ArtisanDetail;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getArtisanById } from "../services/api";
import ContactForm from "../components/ContactForm";

const ArtisansDetail = () => {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    const fetchArtisan = async () => {
      const data = await getArtisanById(id);
      setArtisan(data);
    };
    fetchArtisan();
  }, [id]);

  if (!artisan) return <p>Chargement...</p>;

  return (
    <div className="row">
      <div className="col-md-6">
        <img
          src={artisan.image}
          alt={`Photo ou logo de ${artisan.nom}`}
          className="img-fluid rounded mb-3"
        />
      </div>
      <div className="col-md-6">
        <h1>{artisan.nom}</h1>
        <p>
          <strong>Note : </strong>
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i}>
              {i < Math.round(artisan.note) ? "★" : "☆"}
            </span>
          ))}
        </p>
        <p>
          <strong>Spécialité : </strong>{artisan.Specialite?.nom}
        </p>
        <p>
          <strong>Localisation : </strong>{artisan.localisation}
        </p>
        <p>
          <strong>À propos :</strong> {artisan.description}
        </p>
        {artisan.site_web && (
          <p>
            <a href={artisan.site_web} target="_blank" rel="noreferrer">
              Visiter le site web
            </a>
          </p>
        )}
      </div>

      <div className="col-12 mt-4">
        <h2>Contacter l'artisan</h2>
        <ContactForm artisanEmail={artisan.email} />
      </div>
    </div>
  );
};

export default ArtisansDetail;

<Helmet>
  <title>{artisan.nom} - Artisan en Auvergne-Rhône-Alpes</title>
  <meta
    name="description"
    content={`Fiche détaillée de ${artisan.nom}, ${artisan.Specialite?.nom}, ${artisan.localisation}. Contactez-le facilement via le formulaire.`}
  />
</Helmet>

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getArtisanById } from "../services/api";
import ContactForm from "../components/ContactForm";

const ArtisanDetail = () => {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    getArtisanById(id).then(setArtisan);
  }, [id]);

  if (!artisan) return <p>Chargement...</p>;

  return (
    <div className="container mt-4">
      <h1>{artisan.nom}</h1>
      <img src={artisan.image} alt={artisan.nom} className="img-fluid mb-3"/>
      <p>⭐ {artisan.note}/5</p>
      <p>{artisan.Specialite?.nom} - {artisan.localisation}</p>
      <p>{artisan.description}</p>
      {artisan.site_web && <a href={artisan.site_web} target="_blank" rel="noreferrer">Site web</a>}
      <ContactForm artisanName={artisan.nom} />
    </div>
  );
};

export default ArtisanDetail;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getArtisanById } from "../services/api";
import ContactForm from "../components/ContactForm";

const ArtisanDetail = () => {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);

  useEffect(() => {
    getArtisanById(id).then(setArtisan);
  }, [id]);

  if (!artisan) return <p>Chargement...</p>;

  return (
    <div className="container mt-4">
      <h1>{artisan.nom}</h1>
      <img src={artisan.image} alt={artisan.nom} className="img-fluid mb-3"/>
      <p>⭐ {artisan.note}/5</p>
      <p>{artisan.Specialite?.nom} - {artisan.localisation}</p>
      <p>{artisan.description}</p>
      {artisan.site_web && <a href={artisan.site_web} target="_blank" rel="noreferrer">Site web</a>}
      <ContactForm artisanName={artisan.nom} />
    </div>
  );
};

export default ArtisanDetail;

