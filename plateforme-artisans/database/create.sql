CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL
);

CREATE TABLE specialites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  categorie_id INT NOT NULL,
  FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

CREATE TABLE artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  note DECIMAL(2,1),
  localisation VARCHAR(150),
  description TEXT,
  image VARCHAR(255),
  site_web VARCHAR(255),
  specialite_id INT NOT NULL,
  FOREIGN KEY (specialite_id) REFERENCES specialites(id)
);

CREATE DATABASE IF NOT EXISTS artisans_db;
USE artisans_db;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL
);

CREATE TABLE specialites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  categorie_id INT NOT NULL,
  FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

CREATE TABLE artisans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  note DECIMAL(2,1),
  localisation VARCHAR(150),
  description TEXT,
  image VARCHAR(255),
  site_web VARCHAR(255),
  specialite_id INT NOT NULL,
  FOREIGN KEY (specialite_id) REFERENCES specialites(id)
);

-- Catégories
INSERT INTO categories (nom) VALUES
('Bâtiment'),
('Services'),
('Alimentation');

-- Spécialités
INSERT INTO specialites (nom, categorie_id) VALUES
('Menuiserie', 1),
('Peinture', 1),
('Plomberie', 1),
('Coiffure', 2),
('Boulangerie', 3);

-- Artisans
INSERT INTO artisans (nom, note, localisation, description, image, site_web, specialite_id) VALUES
('Dupont Menuiserie', 4.5, 'Lyon', 'Entreprise familiale spécialisée en menuiserie.', '/images/artisans/dupont.jpg', 'https://dupont-menuiserie.fr', 1),
('Peintures & Cie', 4.2, 'Grenoble', 'Peintres professionnels depuis 20 ans.', '/images/artisans/peinture.jpg', '', 2),
('Plomberie Expert', 4.8, 'Clermont-Ferrand', 'Plombiers qualifiés et rapides.', '/images/artisans/plomberie.jpg', 'https://plomberie-expert.fr', 3),
('Salon Chic', 4.1, 'Lyon', 'Salon de coiffure moderne et tendance.', '/images/artisans/coiffure.jpg', 'https://salonchic.fr', 4),
('Boulangerie du Parc', 4.9, 'Grenoble', 'Pain artisanal et viennoiseries maison.', '/images/artisans/boulangerie.jpg', '', 5),
('Menuiserie Lyonnaise', 4.6, 'Lyon', 'Fabrication sur mesure de meubles et portes.', '/images/artisans/menuiserielyon.jpg', '', 1),
('Peinture Express', 4.0, 'Chambéry', 'Peinture intérieure et extérieure.', '/images/artisans/peinture2.jpg', 'https://peinture-express.fr', 2),
('Plomberie Rapide', 3.9, 'Annecy', 'Interventions urgentes 24/7.', '/images/artisans/plomberie2.jpg', '', 3),
('Coiffure Trend', 4.3, 'Valence', 'Coupe et coloration tendance.', '/images/artisans/coiffure2.jpg', '', 4),
('Boulangerie du Centre', 4.7, 'Clermont-Ferrand', 'Pains et pâtisseries artisanales.', '/images/artisans/boulangerie2.jpg', 'https://boulangeriecentre.fr', 5);

