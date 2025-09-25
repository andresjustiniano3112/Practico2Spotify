const db = require("../models");
const { Album, Artista } = db;

exports.getAll = async (req, res) => {
  try {
    const albums = await Album.findAll({
      order: [["nombre", "ASC"]],
      include: [{ model: Artista, as: "artista" }]
    });
    res.json(albums);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.create = async (req, res) => {
  try {
    const { nombre, artistaId } = req.body;
    const imagen = req.file ? `/uploads/images/${req.file.filename}` : null;
    const album = await Album.create({ nombre, artistaId, imagen });
    const full = await Album.findByPk(album.id, { include: [{ model: Artista, as: "artista" }] });
    res.status(201).json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.update = async (req, res) => {
  try {
    const album = await Album.findByPk(req.params.id);
    if (!album) return res.status(404).json({ error: "Álbum no encontrado" });

    const { nombre, artistaId } = req.body;
    if (typeof nombre !== "undefined") album.nombre = nombre;
    if (typeof artistaId !== "undefined") album.artistaId = artistaId;
    if (req.file) album.imagen = `/uploads/images/${req.file.filename}`;
    await album.save();

    const full = await Album.findByPk(album.id, { include: [{ model: Artista, as: "artista" }] });
    res.json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.remove = async (req, res) => {
  try {
    const deleted = await Album.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Álbum no encontrado" });
    res.json({ message: "Álbum eliminado" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
