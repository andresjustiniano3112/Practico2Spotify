const generoSvc  = require("../services/genero.service");
const artistaSvc = require("../services/artista.service");
const albumSvc   = require("../services/album.service");
const cancionSvc = require("../services/cancion.service");

exports.index = async (req, res) => {
  try {
    const [generos, artistas, albums, canciones] = await Promise.all([
      generoSvc.list(),
      artistaSvc.list(),
      albumSvc.list(),
      cancionSvc.list(),
    ]);
    res.render("home/index", { generos, artistas, albums, canciones, msg: req.query.msg || null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};
