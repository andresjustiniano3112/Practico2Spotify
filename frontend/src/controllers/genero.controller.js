const generoSvc = require("../services/genero.service");
const artistaSvc = require("../services/artista.service");
const { toFormData } = require("../utils/multipart");


exports.index = async (req, res) => {
  try {
    const generos = await generoSvc.list();
    res.render("generos/index", { generos, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};


exports.admin = async (req, res) => {
  try {
    const generos = await generoSvc.list();
    res.render("generos/admin", { generos, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.create = async (req, res) => {
  try {
    const formData = toFormData({
      fields: { nombre: req.body.nombre },
      files:  { imagen: req.file } 
    });
    await generoSvc.create(formData);
    res.redirect("/admin/generos?msg=Género+creado");
  } catch (err) {
    res.redirect("/admin/generos?msg=" + encodeURIComponent(err.message));
  }
};

exports.update = async (req, res) => {
  try {
    const formData = toFormData({
      fields: { nombre: req.body.nombre },
      files:  { imagen: req.file } 
    });
    await generoSvc.update(req.params.id, formData);
    res.redirect("/admin/generos?msg=Género+actualizado");
  } catch (err) {
    res.redirect("/admin/generos?msg=" + encodeURIComponent(err.message));
  }
};

exports.remove = async (req, res) => {
  try {
    await generoSvc.remove(req.params.id);
    res.redirect("/admin/generos?msg=Género+eliminado");
  } catch (err) {
    res.redirect("/admin/generos?msg=" + encodeURIComponent(err.message));
  }
};

exports.show = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const [generos, artistas] = await Promise.all([generoSvc.list(), artistaSvc.list()]);
    const genero = generos.find(g => g.id === id);
    const artistasDelGenero = artistas.filter(a => (a.generos || []).some(g => g.id === id));
    res.render("generos/show", { genero, artistas: artistasDelGenero, msg: null });
  } catch (err) { res.status(500).send(err.message); }
};