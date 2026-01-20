import { Link } from "react-router-dom";

const ArtisanCard = ({ artisan }) => {
  return (
    <div className="card h-100">
      <img
        src={artisan.image}
        className="card-img-top"
        alt={`Logo ou photo de ${artisan.nom}`}
      />
      <div className="card-body">
        <h5 className="card-title">{artisan.nom}</h5>
        <p className="card-text">{artisan.Specialite?.nom}</p>
        <p className="card-text">{artisan.localisation}</p>
        <Link to={`/artisan/${artisan.id}`} className="btn btn-primary">
          Voir la fiche
        </Link>
      </div>
    </div>
  );
};

export default ArtisanCard;

import { Link } from "react-router-dom";

const ArtisanCard = ({ artisan }) => (
  <div className="card mb-3" style={{ width: '18rem' }}>
    <img src={artisan.image} className="card-img-top" alt={artisan.nom} />
    <div className="card-body">
      <h5 className="card-title">{artisan.nom}</h5>
      <p className="card-text">{artisan.Specialite?.nom} - {artisan.localisation}</p>
      <p className="card-text">⭐ {artisan.note}/5</p>
      <Link to={`/artisan/${artisan.id}`} className="btn btn-primary">Voir la fiche</Link>
    </div>
  </div>
);

export default ArtisanCard;
