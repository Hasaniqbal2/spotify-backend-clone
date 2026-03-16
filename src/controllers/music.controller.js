const musicModel = require("../models/music.model");
const ImageKit = require("../services/storage.services");
const jwt = require("jsonwebtoken");
const albumModel = require("../models/album.model");

async function createMusic(req, res) {


    const { title } = req.body;
    const image = req.file;

    if (!image) {
        return res.status(400).json({ message: "No file uploaded" })
    }

    //now decoded was in the middleware but now we have access to it here because we made a property called user in the middleware
    const decoded = req.user;

    const result = await ImageKit.uploadImage(image.buffer.toString("base64"), image.originalname);
    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id
    });

    return res.status(201).json({
        message: "Music created successfully", music: {
            _id: music._id,
            title: music.title,
            uri: music.uri,
            artist: music.artist,
        }
    });

}

//there is a lot of repetition of code here and can be solved by using middleware


async function createAlbum(req, res) {
    const { title, musics } = req.body;
    const decoded = req.user;
    const album = await albumModel.create({
        title,
        artist: decoded.id,
        music: musics
    })
    res.status(201).json({
        message: "Album created successfully", album: {
            id: album._id,
            title: album.title,
            artist: album.artist,
            music: album.music
        }
    })
}

async function getAllMusic(req, res) {
    try {
        const musics = await musicModel.find().limit(20).populate("artist"); //populate is used to get the data of the artist
        res.status(200).json({                              //limit is used to limit the number of musics to avoid overflow
            message: "All music fetched successfully",
            musics: musics
        });
    } catch (error) {
        console.error("[GET ALL MUSIC ERROR]", error.message);
        res.status(500).json({ message: "Server error: " + error.message });
    }
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().limit(20).select("title artist").populate("artist", "username email");
    res.status(200).json({                          //select is used to select the data we want to show
        message: "All albums fetched successfully",
        albums: albums
    })
}               //.skip is used to skip the number of musics from start

async function getAlbumById(req, res) {
    const Id = req.params.id;
    const album = await albumModel.findById(Id).populate("artist", "username email");
    res.status(200).json({
        message: "Album fetched successfully",
        album: album
    })
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    return res.status(200).json({ message: "User logged out successfully" });
}

module.exports = { createMusic, createAlbum, getAllMusic, getAllAlbums, getAlbumById, logoutUser }