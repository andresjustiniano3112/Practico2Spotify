const db = require("../models");
const { Genero } = db;


exports.getAll = async (req, res) => {
  try {
    const generos = await Genero.findAll({ order: [["nombre", "ASC"]] });
    res.json(generos);
  } catch (e) { res.status(500).json({ error: e.message }); }
};

exports.create = async (req, res) => {
  try {
    const { nombre } = req.body;
    const imagen = req.file ? `/uploads/images/${req.file.filename}` : null;
    const genero = await Genero.create({ nombre, imagen });
    res.status(201).json(genero);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.update = async (req, res) => {
  try {
    const { nombre } = req.body;
    const genero = await Genero.findByPk(req.params.id);
    if (!genero) return res.status(404).json({ error: "Género no encontrado" });
    if (typeof nombre !== "undefined") genero.nombre = nombre;
    if (req.file) genero.imagen = `/uploads/images/${req.file.filename}`;
    await genero.save();
    res.json(genero);
  } catch (e) { res.status(500).json({ error: e.message }); }
};


exports.remove = async (req, res) => {
  try {
    const deleted = await Genero.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: "Género no encontrado" });
    res.json({ message: "Género eliminado" });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
