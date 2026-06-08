const mongoose = require("mongoose")

const BlackListTokenSchema = new mongoose.Schema({

    token: {
        type: String,
        required: [true, "Token is required to be added in blacklist"]
    }

}, {
    timestamps: true
})

const tokenBlacklistmodel = mongoose.model(
    "BlackListTokens",
    BlackListTokenSchema
)

module.exports = tokenBlacklistmodel