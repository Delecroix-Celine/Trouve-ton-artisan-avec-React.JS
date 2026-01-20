import express from "express";
import {
  getAllArtisans,
  getArtisanById,
  searchArtisans,
  getArtisansByCategory
} from "../controllers/artisan.controller.js";

const Router = express.Router();

// GET /api/artisans
router.get("/artisans", getAllArtisans);

// GET /api/artisans/:id
router.get("/artisans/:id", getArtisanById);

// GET /api/artisans?search=nom
router.get("/artisans/search", searchArtisans);

// GET /api/categories/:id/artisans
router.get("/categories/:id/artisans", getArtisansByCategory);

export default Router;

import express from "express";
import {
  getAllArtisans,
  getArtisanById,
  searchArtisans,
  getArtisansByCategory,
  getCategories
} from "../controllers/artisan.controller.js";

const router = express.Router();

// Route catégories
router.get("/categories", getCategories);

// Route artisans
router.get("/artisans", getAllArtisans);
router.get("/artisans/:id", getArtisanById);

// Recherche par nom
router.get("/artisans/search", searchArtisans);

// Artisans par catégorie
router.get("/categories/:id/artisans", getArtisansByCategory);

export default Router;
