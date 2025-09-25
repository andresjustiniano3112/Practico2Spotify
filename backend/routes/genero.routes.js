const express = require("express");
const router = express.Router();
const generoCtrl = require("../controllers/genero.controller");
const { uploadImage } = require("../middlewares/multer");


router.get("/", generoCtrl.getAll);
router.post("/", uploadImage.single("imagen"), generoCtrl.create);
router.put("/:id", uploadImage.single("imagen"), generoCtrl.update);
router.delete("/:id", generoCtrl.remove);

module.exports = router;
