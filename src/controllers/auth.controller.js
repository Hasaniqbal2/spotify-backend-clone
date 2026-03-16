const userModel = require("../models/user.model");
const JWT = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

async function registerUser(req, res) {
    if (!req.body) {
        return res.status(400).json({ message: "Request body is missing. Make sure Content-Type is set to application/json." });
    }
    const { username, email, password, role = 'user' } = req.body;
    const UserExists = await userModel.findOne({
        $or: [
            { username },
            { email }           //$ means OR in MongoDB even if one is true it will return the user
        ]
    })

    if (UserExists) {
        return res.status(400).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);  //10 is the salt value

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    })

    const token = JWT.sign({
        id: user._id,
        role: user.role             //encrypting the user id and role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    return res.status(201).json({ message: "User registered successfully", user });

}

async function loginUser(req, res) {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid password" });
    }

    const token = JWT.sign({
        id: user._id,
        role: user.role             //encrypting the user id and role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    return res.status(200).json({ message: "User logged in successfully", user });
}

module.exports = { registerUser, loginUser };