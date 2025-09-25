const axios = require("axios");

const http = axios.create({
  baseURL: process.env.API_BASE_URL || "http://localhost:3000/api",
  timeout: 15000,
});


function unwrapError(error) {
  if (error.response) {
    const data = error.response.data;
    if (typeof data === "string") return data;
    if (data?.message) return data.message;
    try { return JSON.stringify(data); } catch { /* noop */ }
    return `HTTP ${error.response.status}`;
  }
  if (error.request) return "Sin respuesta del servidor API";
  return error.message || "Error desconocido";
}


async function request(promise) {
  try {
    const res = await promise;
    return res.data;
  } catch (err) {
    throw new Error(unwrapError(err));
  }
}

module.exports = { http, request };
