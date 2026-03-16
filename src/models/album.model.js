const mongoose = require("mongoose");

const albumScheme = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    music: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "music"
    },
    artist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
});

const albumModel = mongoose.model('album', albumScheme);
module.exports = albumModel