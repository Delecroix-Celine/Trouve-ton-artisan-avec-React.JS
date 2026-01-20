import { Artisan, Specialite, Categorie } from "../models/index.js";

export const getAllArtisans = async (req, res) => {
  const artisans = await Artisan.findAll({
    include: {
      model: Specialite,
      include: Categorie
    }
  });
  res.json(artisans);
};

export const getArtisanById = async (req, res) => {
  const artisan = await Artisan.findByPk(req.params.id, {
    include: Specialite
  });
  if (!artisan) return res.status(404).json({ message: "Artisan introuvable" });
  res.json(artisan);
};

export const searchArtisans = async (req, res) => {
  const { search } = req.query;
  const artisans = await Artisan.findAll({
    where: {
      nom: { [Op.like]: `%${search}%` }
    }
  });
  res.json(artisans);
};

export const getArtisansByCategory = async (req, res) => {
  const artisans = await Artisan.findAll({
    include: {
      model: Specialite,
      where: { categorie_id: req.params.id }
    }
  });
  res.json(artisans);
};

import { Op } from "sequelize";
import { Artisan, Specialite, Categorie } from "../models/index.js";

// GET /api/artisans → liste tous les artisans
export const getallArtisans = async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: {
        model: Specialite,
        include: Categorie
      }
    });
    res.json(artisans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET /api/artisans/:id → fiche artisan
export const getartisanbyId = async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: {
        model: Specialite,
        include: Categorie
      }
    });
    if (!artisan) return res.status(404).json({ message: "Artisan introuvable" });
    res.json(artisan);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET /api/artisans/search?nom=xxx → recherche par nom
export const searchartisans = async (req, res) => {
  try {
    const { nom } = req.query;
    const artisans = await Artisan.findAll({
      where: {
        nom: { [Op.like]: `%${nom}%` }
      },
      include: {
        model: Specialite,
        include: Categorie
      }
    });
    res.json(artisans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET /api/categories/:id/artisans → artisans par catégorie
export const getartisansbycategory = async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      include: {
        model: Specialite,
        where: { categorie_id: req.params.id },
        include: Categorie
      }
    });
    res.json(artisans);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// GET /api/categories → liste des catégories
export const getCategories = async (req, res) => {
  try {
    const categories = await Categorie.findAll();
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
