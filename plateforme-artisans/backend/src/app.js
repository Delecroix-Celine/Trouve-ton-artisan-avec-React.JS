import artisanRoutes from "./routes/artisan.routes.js";

app.use("/api", artisanRoutes);

app.use(helmet());
app.use(cors({ origin: process.env.FRONT_URL }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

import artisanRoutes from "./routes/artisan.routes.js";

const app = express();

// Middlewares globaux
app.use(helmet());
app.use(cors({
  origin: process.env.FRONT_URL,
  methods: ["GET", "POST"],
}));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
}));

app.use(express.json());

// Routes
app.use("/api", artisanRoutes);

export default app;

import app from "./src/app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});

import artisanRoutes from "./routes/artisan.routes.js";

app.use("/api", artisanRoutes);

const contactRoutes = require('./routes/contact');
app.use('/api/contact', contactRoutes);
