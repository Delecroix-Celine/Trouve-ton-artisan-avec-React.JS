import { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { getArtisansByCategory, searchArtisans } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

const ArtisansList = () => {
  const { id } = useParams(); // id catégorie
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const search = query.get("search");

  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    const fetchArtisans = async () => {
      if (search) {
        const data = await searchArtisans(search);
        setArtisans(data);
      } else if (id) {
        const data = await getArtisansByCategory(id);
        setArtisans(data);
      } else {
        // fallback : tous les artisans
        const data = await fetch("/api/artisans").then(res => res.json());
        setArtisans(data);
      }
    };
    fetchArtisans();
  }, [id, search]);

  return (
    <div className="row">
      {artisans.length === 0 ? (
        <p>Aucun artisan trouvé</p>
      ) : (
        artisans.map((artisan) => (
          <div key={artisan.id} className="col-md-4 mb-3">
            <ArtisanCard artisan={artisan} />
          </div>
        ))
      )}
    </div>
  );
};

export default ArtisansList;

import { useEffect, useState } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import { getArtisans, getArtisansByCategory } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

const ArtisansList = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    if (search) getArtisans(search).then(setArtisans);
    else if (id) getArtisansByCategory(id).then(setArtisans);
    else getArtisans().then(setArtisans);
  }, [id, search]);

  if (!artisans.length) return <p>Aucun artisan trouvé.</p>;

  return (
    <div className="container mt-4 d-flex flex-wrap gap-3">
      {artisans.map(a => <ArtisanCard key={a.id} artisan={a} />)}
    </div>
  );
};

export default ArtisansList;

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getArtisans, getArtisansByCategory } from "../services/api";
import ArtisanCard from "../components/ArtisanCard";

const ArtisansList = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  const [artisans, setArtisans] = useState([]);

  useEffect(() => {
    if (search) getArtisans(search).then(setArtisans);
    else if (id) getArtisansByCategory(id).then(setArtisans);
    else getArtisans().then(setArtisans);
  }, [id, search]);

  return (
    <div className="container mt-4">
      {artisans.length === 0 ? (
        <p>Aucun artisan trouvé.</p>
      ) : (
        <div className="d-flex flex-wrap gap-3">
          {artisans.map(a => <ArtisanCard key={a.id} artisan={a} />)}
        </div>
      )}
    </div>
  );
};

export default ArtisansList;

