const API_URL = "http://localhost:3000/api";

export const getCategories = async () => {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
};

export const getArtisans = async () => {
  const res = await fetch(`${API_URL}/artisans`);
  return res.json();
};

export const getArtisanById = async (id) => {
  const res = await fetch(`${API_URL}/artisans/${id}`);
  return res.json();
};

export const getArtisansByCategory = async (id) => {
  const res = await fetch(`${API_URL}/categories/${id}/artisans`);
  return res.json();
};

export const searchArtisans = async (nom) => {
  const res = await fetch(`${API_URL}/artisans/search?nom=${nom}`);
  return res.json();
};

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getCategories = () => axios.get(`${API_URL}/categories`).then(res => res.data);
export const getArtisans = (search) => {
  const url = search ? `${API_URL}/artisans/search?nom=${search}` : `${API_URL}/artisans`;
  return axios.get(url).then(res => res.data);
};
export const getArtisanById = (id) => axios.get(`${API_URL}/artisans/${id}`).then(res => res.data);
export const getArtisansByCategory = (id) => axios.get(`${API_URL}/categories/${id}/artisans`).then(res => res.data);
