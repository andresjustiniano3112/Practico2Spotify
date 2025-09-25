const express = require("express");
const router = express.Router();
const artistaCtrl = require("../controllers/artista.controller");
const { uploadImage } = require("../middlewares/multer");


router.get("/", artistaCtrl.getAll);                
router.post("/", uploadImage.single("imagen"), artistaCtrl.create); 
router.put("/:id", uploadImage.single("imagen"), artistaCtrl.update); 
router.delete("/:id", artistaCtrl.remove);         

module.exports = router;
