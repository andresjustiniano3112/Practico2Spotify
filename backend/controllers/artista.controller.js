const db = require("../models");
const { Artista, Genero } = db;


exports.getAll = async (req, res) => {
  try {
    const artistas = await Artista.findAll({
      order: [["nombre", "ASC"]],
      include: [{ model: Genero, as: "generos", through: { attributes: [] } }]
    });
    res.json(artistas);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.create = async (req, res) => {
  try {
    const { nombre } = req.body;
    const imagen = req.file ? `/uploads/images/${req.file.filename}` : null;
    const artista = await Artista.create({ nombre, imagen });

    
    let { generosIds } = req.body;
    if (typeof generosIds === "string") generosIds = [generosIds];
    if (Array.isArray(generosIds) && generosIds.length) {
      await artista.setGeneros(generosIds);
    }
    const full = await Artista.findByPk(artista.id, { include: [{ model: Genero, as: "generos", through: { attributes: [] } }] });
    res.status(201).json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.update = async (req, res) => {
  try {
    const artista = await Artista.findByPk(req.params.id);
    if (!artista) return res.status(404).json({ error: "Artista no encontrado" });

    const { nombre } = req.body;
    if (typeof nombre !== "undefined") artista.nombre = nombre;
    if (req.file) artista.imagen = `/uploads/images/${req.file.filename}`;
    await artista.save();

    let { generosIds } = req.body;
    if (typeof generosIds === "string") generosIds = [generosIds];
    if (Array.isArray(generosIds)) await artista.setGeneros(generosIds);

    const full = await Artista.findByPk(artista.id, { include: [{ model: Genero, as: "generos", through: { attributes: [] } }] });
    res.json(full);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.remove = async (req, res) => {
  try {
    const deleted = await Artista.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Artista no encontrado" });
    res.json({ message: "Artista eliminado" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
