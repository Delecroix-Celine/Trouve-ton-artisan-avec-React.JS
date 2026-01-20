const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-start">
        {/* Menu légal */}
        <nav className="mb-3 mb-md-0">
          <ul className="list-unstyled">
            <li><a href="#" className="text-white">Mentions légales</a></li>
            <li><a href="#" className="text-white">Données personnelles</a></li>
            <li><a href="#" className="text-white">Accessibilité</a></li>
            <li><a href="#" className="text-white">Cookies</a></li>
          </ul>
        </nav>

        {/* Adresse et contacts */}
        <div>
          <p>101 cours Charlemagne</p>
          <p>CS 20033</p>
          <p>69269 LYON CEDEX 02, France</p>
          <p>+33 (0)4 26 73 40 00</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
