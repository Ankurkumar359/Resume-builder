const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const tokenBlacklistModel = require('../models/blacklist.model')

const authCookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000
}

async function registerUserController(req, res) {

    try {

        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "please provide username, email and password"
            });
        }

        const isUserAlreadyExists = await userModel.findOne({
            $or: [{ username }, { email }]
        });

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: "username or email already exists"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password: hash
        });

        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, authCookieOptions);

        console.log("REGISTER SUCCESS:", user.username)
        res.status(201).json({
            message: "user registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    }

    catch (err) {
        console.log("REGISTER FAILED:", err.message)
        res.status(500).json({
            message: err.message
        });
    }
}

async function loginUserController(req, res) {

    try {

        const { email, password } = req.body;

        const user = await userModel.findOne({
            email
        });

        if (!user) {
            return res.status(400).json({
                message: "invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.cookie("token", token, authCookieOptions);

        console.log("LOGIN SUCCESS:", user.username)
        res.status(200).json({
            message: "user login successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    }

    catch (err) {
        console.log("LOGIN FAILED:", err.message)
        res.status(500).json({
            message: err.message
        });
    }
}
async function logoutUserController(req, res) {
    const token = req.cookies.token
    if(token){
     await tokenBlacklistModel.create({token})
    }
    console.log("LOGOUT SUCCESS")
    res.clearCookie("token", {
        httpOnly: authCookieOptions.httpOnly,
        sameSite: authCookieOptions.sameSite,
        secure: authCookieOptions.secure
    })
    res.status(200).json({
        message:"user logged out successfully"
    })
}

async function getMeUserController(req, res) {

    try {

        const user = await userModel.findById(req.user.id)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })

    }
    catch (err) {

        res.status(500).json({
            message: err.message
        })

    }
}




module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeUserController
};
