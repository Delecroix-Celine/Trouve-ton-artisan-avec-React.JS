import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="text-center mt-5">
      <img
        src="/images/404.png" // tu peux mettre ton image favicon/logo 404
        alt="Page non trouvée"
        className="img-fluid mb-3"
        style={{ maxWidth: "300px" }}
      />
      <h1>Page non trouvée</h1>
      <p>La page que vous recherchez n’existe pas.</p>
      <Link to="/" className="btn btn-primary mt-3">
        Retour à l’accueil
      </Link>
    </div>
  );
};

export default NotFound;
