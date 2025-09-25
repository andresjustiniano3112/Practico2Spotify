const express = require("express");
const router = express.Router();
const albumCtrl = require("../controllers/album.controller");
const { uploadImage } = require("../middlewares/multer");


router.get("/", albumCtrl.getAll);                 
router.post("/", uploadImage.single("imagen"), albumCtrl.create); 
router.put("/:id", uploadImage.single("imagen"), albumCtrl.update); 
router.delete("/:id", albumCtrl.remove);          

module.exports = router;
