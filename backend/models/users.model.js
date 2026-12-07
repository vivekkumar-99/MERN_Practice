const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type : String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index : true
    },
    email: {
        type : String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    fullName: {
        type : String,
        required: true,
        trim: true,
        index : true
    },
    avtar : {
        type: String,
        required : true,
    },
    coverImage : {
        type: String
    },
    watchHistory : [
        {
            type : Schema.Types.ObjectId,
            ref : "video"
        }
    ],
    password: {
        type : String,
        required : true
    },
    refreshToken : {
        type: String
    }
    
}, {timestamps : true})

const UserData = mongoose.model("USerData", userSchema)

module.exports = UserData;