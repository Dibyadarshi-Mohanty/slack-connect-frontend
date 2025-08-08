import axios from "axios";

const API_BASE = "https://slack-connect-backend-s25v.onrender.com"; 

export const api = axios.create({
  baseURL: API_BASE,
});
