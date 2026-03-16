const express = require("express");
const MusicController = require("../controllers/music.controller");
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../middleware/auth.middleware");

const upload = multer({
    storage: multer.memoryStorage(),
})


router.post("/upload", authMiddleware.authArtist, upload.single("music"), MusicController.createMusic);
router.post("/album", authMiddleware.authArtist, MusicController.createAlbum);
router.get("/", authMiddleware.authUser, MusicController.getAllMusic);
router.get("/albums", authMiddleware.authUser, MusicController.getAllAlbums);
router.get("/album/:id", authMiddleware.authUser, MusicController.getAlbumById);
router.post("/logout", authMiddleware.authUser, MusicController.logoutUser);

//it is done by simply adding /logout in the url and clearing the cookie
//Token blacklisting is done by adding the token in the blacklist collection

module.exports = router; 