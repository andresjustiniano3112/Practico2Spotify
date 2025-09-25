const { http, request } = require("./http");


async function list() {
  return request(http.get("/albums"));
}

async function create(formData) {
  return request(http.post("/albums", formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function update(id, formData) {
  return request(http.put(`/albums/${id}`, formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function remove(id) {
  return request(http.delete(`/albums/${id}`));
}

module.exports = { list, create, update, remove };
