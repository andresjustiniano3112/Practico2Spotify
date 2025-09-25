const db = require("../models");
const { Cancion, Album, Artista } = db;


exports.getAll = async (req, res) => {
  try {
    const canciones = await Cancion.findAll({
      order: [["nombre", "ASC"]],
      include: [{ model: Album, as: "album", include: [{ model: Artista, as: "artista" }] }]
    });
    res.json(canciones);
  } catch (e) { res.status(500).json({ error: e.message }); }
};




exports.create = async (req, res) => {
  try {
    const { nombre, albumId } = req.body;
    const archivo = req.files?.archivo?.[0] || null;
    const imagen  = req.files?.imagen?.[0]  || null;

    if (!archivo || !imagen) {
      return res.status(400).json({ error: "Se requieren archivo (audio) e imagen" });
    }

    const cancion = await Cancion.create({
      nombre,
      albumId,
      archivo: `/uploads/audio/${archivo.filename}`,
      imagen:  `/uploads/images/${imagen.filename}`,
    });

    const full = await Cancion.findByPk(cancion.id, {
      include: [{ model: Album, as: "album", include: [{ model: Artista, as: "artista" }] }]
    });
    res.status(201).json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.update = async (req, res) => {
  try {
    const cancion = await Cancion.findByPk(req.params.id);
    if (!cancion) return res.status(404).json({ error: "Canción no encontrada" });

    const { nombre, albumId } = req.body;
    const archivo = req.files?.archivo?.[0] || null;
    const imagen  = req.files?.imagen?.[0]  || null;

    if (typeof nombre !== "undefined")  cancion.nombre  = nombre;
    if (typeof albumId !== "undefined") cancion.albumId = albumId;
    if (archivo) cancion.archivo = `/uploads/audio/${archivo.filename}`;
    if (imagen)  cancion.imagen  = `/uploads/images/${imagen.filename}`;

    await cancion.save();

    const full = await Cancion.findByPk(cancion.id, {
      include: [{ model: Album, as: "album", include: [{ model: Artista, as: "artista" }] }]
    });
    res.json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};



exports.remove = async (req, res) => {
  try {
    const deleted = await Cancion.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Canción no encontrada" });
    res.json({ message: "Canción eliminada" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
