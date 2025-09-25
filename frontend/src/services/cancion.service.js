const { http, request } = require("./http");


async function list() {
  return request(http.get("/canciones"));
}


async function create(formData) {
  return request(http.post("/canciones", formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function update(id, formData) {
  return request(http.put(`/canciones/${id}`, formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function remove(id) {
  return request(http.delete(`/canciones/${id}`));
}

module.exports = { list, create, update, remove };
