const { http, request } = require("./http");

async function list() {
  return request(http.get("/generos"));
}

async function create(formData) {
  return request(http.post("/generos", formData, {
    headers: formData.getHeaders?.(),
  }));
}

async function update(id, formData) {
  return request(http.put(`/generos/${id}`, formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function remove(id) {
  return request(http.delete(`/generos/${id}`));
}

module.exports = { list, create, update, remove };
