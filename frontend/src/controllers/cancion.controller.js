const cancionSvc = require("../services/cancion.service");
const albumSvc   = require("../services/album.service");
const { toFormData } = require("../utils/multipart");

exports.index = async (req, res) => {
  try {
    const canciones = await cancionSvc.list();
    res.render("canciones/index", { canciones, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};


exports.admin = async (req, res) => {
  try {
    const [canciones, albums] = await Promise.all([
      cancionSvc.list(),
      albumSvc.list(),
    ]);
    res.render("canciones/admin", { canciones, albums, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.create = async (req, res) => {
  try {
    const archivo = req.files?.archivo?.[0];
    const imagen  = req.files?.imagen?.[0];
    const formData = toFormData({
      fields: { nombre: req.body.nombre, albumId: req.body.albumId },
      files:  { archivo, imagen } 
    });
    await cancionSvc.create(formData);
    res.redirect("/admin/canciones?msg=Canción+creada");
  } catch (err) {
    res.redirect("/admin/canciones?msg=" + encodeURIComponent(err.message));
  }
};

exports.update = async (req, res) => {
  try {
    const archivo = req.files?.archivo?.[0]; 
    const imagen  = req.files?.imagen?.[0];  
    const formData = toFormData({
      fields: { nombre: req.body.nombre, albumId: req.body.albumId },
      files:  { archivo, imagen }
    });
    await cancionSvc.update(req.params.id, formData);
    res.redirect("/admin/canciones?msg=Canción+actualizada");
  } catch (err) {
    res.redirect("/admin/canciones?msg=" + encodeURIComponent(err.message));
  }
};


exports.remove = async (req, res) => {
  try {
    await cancionSvc.remove(req.params.id);
    res.redirect("/admin/canciones?msg=Canción+eliminada");
  } catch (err) {
    res.redirect("/admin/canciones?msg=" + encodeURIComponent(err.message));
  }
};
