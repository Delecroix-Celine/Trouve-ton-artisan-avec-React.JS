const ContactForm = () => {
  return (
    <form>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          className="form-control"
          required
          aria-required="true"
        />
      </div>
    </form>
  );
};

export default ContactForm;

import { useState } from "react";

const ContactForm = ({ artisanEmail }) => {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    objet: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici on pourrait appeler une API pour envoyer un email
    alert("Message envoyé (simulation) !");
    setForm({ nom: "", email: "", objet: "", message: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="nom" className="form-label">
          Nom
        </label>
        <input
          id="nom"
          name="nom"
          type="text"
          className="form-control"
          value={form.nom}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="email" className="form-label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>
      <div className="mb-3">
        <label htmlFor="objet" className="form-label">
          Objet
        </label>
        <input
          id="objet"
          name="objet"
          type="text"
          className="form-control"
          value={form.objet}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-3">
        <label htmlFor="message" className="form-label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className="form-control"
          value={form.message}
          onChange={handleChange}
          rows="5"
          required
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary">
        Envoyer
      </button>
    </form>
  );
};

export default ContactForm;

import { useState } from "react";
import axios from "axios";

const ContactForm = ({ artisanName }) => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    objet: "",
    message: ""
  });
  const [status, setStatus] = useState("");

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus("Envoi en cours...");

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/contact`, { ...formData, artisan: artisanName });
      setStatus("Message envoyé avec succès !");
      setFormData({ nom: "", email: "", objet: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus("Erreur lors de l'envoi du message.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <h3>Contacter {artisanName}</h3>

      <div className="mb-3">
        <label htmlFor="nom" className="form-label">Nom</label>
        <input
          id="nom"
          name="nom"
          type="text"
          className="form-control"
          value={formData.nom}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="objet" className="form-label">Objet</label>
        <input
          id="objet"
          name="objet"
          type="text"
          className="form-control"
          value={formData.objet}
          onChange={handleChange}
          required
          aria-required="true"
        />
      </div>

      <div className="mb-3">
        <label htmlF>
