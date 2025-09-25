const router = require("express").Router();

const homeCtrl    = require("../controllers/home.controller");
const generoCtrl  = require("../controllers/genero.controller");
const artistaCtrl = require("../controllers/artista.controller");
const albumCtrl   = require("../controllers/album.controller");
const cancionCtrl = require("../controllers/cancion.controller");


router.get("/", homeCtrl.index);


router.get("/generos",   generoCtrl.index);
router.get("/artistas",  artistaCtrl.index);
router.get("/albums",    albumCtrl.index);
router.get("/canciones", cancionCtrl.index);


router.get("/generos/:id",   generoCtrl.show);   
router.get("/artistas/:id",  artistaCtrl.show);  
router.get("/albums/:id",    albumCtrl.show);

module.exports = router;
