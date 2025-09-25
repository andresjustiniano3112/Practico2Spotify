const artistaSvc = require("../services/artista.service");
const generoSvc  = require("../services/genero.service");
const albumSvc   = require("../services/album.service");
const { toFormData } = require("../utils/multipart");


exports.index = async (req, res) => {
  try {
    const artistas = await artistaSvc.list();
    res.render("artistas/index", { artistas, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};


exports.admin = async (req, res) => {
  try {
    const [artistas, generos] = await Promise.all([
      artistaSvc.list(),
      generoSvc.list(),
    ]);
    res.render("artistas/admin", { artistas, generos, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.create = async (req, res) => {
  try {
    
    let { generosIds } = req.body;
    if (typeof generosIds === "string") generosIds = [generosIds];

    const formData = toFormData({
      fields: { nombre: req.body.nombre, generosIds },
      files:  { imagen: req.file } 
    });

    await artistaSvc.create(formData);
    res.redirect("/admin/artistas?msg=Artista+creado");
  } catch (err) {
    res.redirect("/admin/artistas?msg=" + encodeURIComponent(err.message));
  }
};

exports.update = async (req, res) => {
  try {
    let { generosIds } = req.body;
    if (typeof generosIds === "string") generosIds = [generosIds];

    const formData = toFormData({
      fields: { nombre: req.body.nombre, generosIds },
      files:  { imagen: req.file } 
    });

    await artistaSvc.update(req.params.id, formData);
    res.redirect("/admin/artistas?msg=Artista+actualizado");
  } catch (err) {
    res.redirect("/admin/artistas?msg=" + encodeURIComponent(err.message));
  }
};

exports.remove = async (req, res) => {
  try {
    await artistaSvc.remove(req.params.id);
    res.redirect("/admin/artistas?msg=Artista+eliminado");
  } catch (err) {
    res.redirect("/admin/artistas?msg=" + encodeURIComponent(err.message));
  }
};


exports.show = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [artistas, albums] = await Promise.all([
      artistaSvc.list(),
      albumSvc.list(),
    ]);

    const artista = artistas.find(a => a.id === id) || null;

  
    const albumsDelArtista = albums.filter(alb =>
      (alb.artistaId ?? alb.artista?.id) === id
    );

    res.render("artistas/show", { artista, albums: albumsDelArtista, msg: null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};