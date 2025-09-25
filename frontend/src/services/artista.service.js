const { http, request } = require("./http");


async function list() {
  return request(http.get("/artistas"));
}


async function create(formData) {
  return request(http.post("/artistas", formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function update(id, formData) {
  return request(http.put(`/artistas/${id}`, formData, {
    headers: formData.getHeaders?.(),
  }));
}


async function remove(id) {
  return request(http.delete(`/artistas/${id}`));
}

module.exports = { list, create, update, remove };
