const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// Configurer transporteur SMTP (ex: Gmail, ou serveur pro)
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: false, // true pour 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

router.post('/', async (req, res) => {
  const { nom, email, objet, message, artisan } = req.body;

  if (!nom || !email || !objet || !message || !artisan)
    return res.status(400).json({ error: "Tous les champs sont requis" });

  const mailOptions = {
    from: `"${nom}" <${email}>`,
    to: process.env.CONTACT_RECIPIENT || "artisan@example.com", // email de l’artisan
    subject: `[Contact via plateforme] ${objet} pour ${artisan}`,
    text: message
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email envoyé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Erreur serveur" });
  }
});

module.exports = router;
