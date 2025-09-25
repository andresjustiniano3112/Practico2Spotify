const router = require("express").Router();
const { upload } = require("../middlewares/upload");

const generoCtrl  = require("../controllers/genero.controller");
const artistaCtrl = require("../controllers/artista.controller");
const albumCtrl   = require("../controllers/album.controller");
const cancionCtrl = require("../controllers/cancion.controller");


router.get("/generos", generoCtrl.admin);
router.post("/generos", upload.single("imagen"), generoCtrl.create);
router.post("/generos/:id/update", upload.single("imagen"), generoCtrl.update);
router.post("/generos/:id/delete", generoCtrl.remove);


router.get("/artistas", artistaCtrl.admin);

router.post("/artistas", upload.single("imagen"), artistaCtrl.create);
router.post("/artistas/:id/update", upload.single("imagen"), artistaCtrl.update);
router.post("/artistas/:id/delete", artistaCtrl.remove);


router.get("/albums", albumCtrl.admin);

router.post("/albums", upload.single("imagen"), albumCtrl.create);
router.post("/albums/:id/update", upload.single("imagen"), albumCtrl.update);
router.post("/albums/:id/delete", albumCtrl.remove);


router.get("/canciones", cancionCtrl.admin);

router.post("/canciones",upload.fields([{ name: "archivo", maxCount: 1 }, { name: "imagen", maxCount: 1 }]),cancionCtrl.create);
router.post("/canciones/:id/update",upload.fields([{ name: "archivo", maxCount: 1 }, { name: "imagen", maxCount: 1 }]),cancionCtrl.update);
router.post("/canciones/:id/delete", cancionCtrl.remove);
module.exports = router;
