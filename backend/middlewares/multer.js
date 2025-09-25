const multer = require("multer");
const path = require("path");
const fs = require("fs");

const imgDir = path.join(__dirname, "..", "uploads", "images");
const audioDir = path.join(__dirname, "..", "uploads", "audio");
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(audioDir, { recursive: true });

const storageImages = multer.diskStorage({
  destination: (req, file, cb) => cb(null, imgDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});
const storageAudio = multer.diskStorage({
  destination: (req, file, cb) => cb(null, audioDir),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});

const storageMedia = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "archivo") return cb(null, audioDir);
    if (file.fieldname === "imagen")  return cb(null, imgDir);
    return cb(new Error("Campo de archivo no soportado: " + file.fieldname));
  },
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});


const uploadImage = multer({ storage: storageImages });
const uploadAudio = multer({ storage: storageAudio });
const uploadMedia = multer({ storage: storageMedia });

module.exports = { uploadImage, uploadAudio, uploadMedia };
