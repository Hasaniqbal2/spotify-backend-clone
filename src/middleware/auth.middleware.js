const jwt = require("jsonwebtoken");

async function authArtist(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })

    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role !== "artist") {
            return res.status(403).json({ message: "You don't have permission to create music" })
        }

        next(); //passes the request to the next middleware or controller

        req.user = decoded;         //we are making a new prperty insdie request called user


    }
    catch (err) {
        console.error("[AUTH MIDDLEWARE ERROR]", err.message);
        return res.status(401).json({ message: "Unauthorized" })
    }
}

async function authUser(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== "user" && decoded.role !== "artist") {
            return res.status(403).json({ message: "You don't have access" })
        }
        req.user = decoded;
        next();
    }
    catch (err) {
        console.error("[AUTH MIDDLEWARE ERROR]", err.message);
        return res.status(401).json({ message: "Unauthorized" })
    }
}

module.exports = { authArtist, authUser }


//whatever data is inside request, it can be read by middleware
//it can also modift the data inside the request too
//it can also send response