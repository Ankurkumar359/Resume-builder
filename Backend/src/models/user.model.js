const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: [true, "Username is required"],
    },

    email: {
        type: String,
        unique: true,
        required: [true, "Email is required"],
    },

    password: {
        type: String,
        required: [true, "Password is required"],
    }
});

const usermodel = mongoose.model("user", schema);

module.exports = usermodel;