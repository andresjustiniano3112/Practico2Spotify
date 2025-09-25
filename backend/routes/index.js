const express = require("express");
const router = express.Router();

router.use("/generos", require("./genero.routes"));
router.use("/artistas", require("./artista.routes"));
router.use("/albums", require("./album.routes"));
router.use("/canciones", require("./cancion.routes"));

module.exports = router;
