// services/api.js
import axios from "axios";

export const getPlaces = () => {
  return axios.get("http://localhost:5000/api/places");
};