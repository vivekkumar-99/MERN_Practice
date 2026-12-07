const mongoose = require("mongoose")

const videoSchema = new mongoose.Schema({
    videoFile: {
        type: String,
        required: true,
    },
     title: {
        type: String,
        required: true,
    },
     discription: {
        type: String,
        required: true,
    }
},{timestamps: true})

const Video = mongoose.model("Video", videoSchema)

module.exports = Video;
