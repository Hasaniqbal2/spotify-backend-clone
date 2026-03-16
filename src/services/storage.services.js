const imageKit = require("@imagekit/nodejs");

const client = new imageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

async function uploadImage(fileBase64, fileName) {
    const response = await client.files.upload({
        file: fileBase64,
        fileName: fileName,
        folder: "/spotify-clone/music",
    });

    return response;
}

module.exports = { uploadImage };






