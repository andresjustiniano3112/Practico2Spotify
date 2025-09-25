const albumSvc   = require("../services/album.service");
const artistaSvc = require("../services/artista.service");
const cancionSvc  = require("../services/cancion.service");
const { toFormData } = require("../utils/multipart");


exports.index = async (req, res) => {
  try {
    const albums = await albumSvc.list();
    res.render("albums/index", { albums, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};


exports.admin = async (req, res) => {
  try {
    const [albums, artistas] = await Promise.all([
      albumSvc.list(),
      artistaSvc.list(),
    ]);
    res.render("albums/admin", { albums, artistas, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.create = async (req, res) => {
  try {
    const formData = toFormData({
      fields: { nombre: req.body.nombre, artistaId: req.body.artistaId },
      files:  { imagen: req.file } 
    });
    await albumSvc.create(formData);
    res.redirect("/admin/albums?msg=Álbum+creado");
  } catch (err) {
    res.redirect("/admin/albums?msg=" + encodeURIComponent(err.message));
  }
};

exports.update = async (req, res) => {
  try {
    const formData = toFormData({
      fields: { nombre: req.body.nombre, artistaId: req.body.artistaId },
      files:  { imagen: req.file } 
    });
    await albumSvc.update(req.params.id, formData);
    res.redirect("/admin/albums?msg=Álbum+actualizado");
  } catch (err) {
    res.redirect("/admin/albums?msg=" + encodeURIComponent(err.message));
  }
};

exports.remove = async (req, res) => {
  try {
    await albumSvc.remove(req.params.id);
    res.redirect("/admin/albums?msg=Álbum+eliminado");
  } catch (err) {
    res.redirect("/admin/albums?msg=" + encodeURIComponent(err.message));
  }
};

exports.show = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const [albums, canciones, artistas] = await Promise.all([
      albumSvc.list(),
      cancionSvc.list(),
      artistaSvc.list(), 
    ]);

    let album = albums.find(a => a.id === id) || null;

 
    if (album && !album.artista && album.artistaId) {
      const artista = artistas.find(ar => ar.id === album.artistaId) || null;
      album = { ...album, artista };
    }

    const cancionesDelAlbum = canciones.filter(c =>
      (c.albumId ?? c.album?.id) === id
    );

    res.render("albums/show", { album, canciones: cancionesDelAlbum, msg: null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};
