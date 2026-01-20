INSERT INTO categories (nom) VALUES
('Bâtiment'),
('Services'),
('Fabrication'),
('Alimentation');

INSERT INTO specialites (nom, categorie_id) VALUES
('Maçonnerie', 1),
('Plomberie', 1),
('Coiffure', 2);

INSERT INTO artisans (nom, note, localisation, description, image, site_web, specialite_id)
VALUES
('Dupont Bâtiment', 4.5, 'Lyon', 'Entreprise de maçonnerie générale', 'dupont.jpg', 'https://dupont.fr', 1);
