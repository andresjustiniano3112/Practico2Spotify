const express = require("express");
const router = express.Router();
const cancionCtrl = require("../controllers/cancion.controller");
const { uploadMedia } = require("../middlewares/multer");


router.get("/", cancionCtrl.getAll);              


router.post("/",uploadMedia.fields([{ name: "archivo", maxCount: 1 }, { name: "imagen", maxCount: 1 }]),cancionCtrl.create);


router.put("/:id",uploadMedia.fields([{ name: "archivo", maxCount: 1 }, { name: "imagen", maxCount: 1 }]),cancionCtrl.update);

router.delete("/:id", cancionCtrl.remove);          

module.exports = router;
