const express = require("express")
const router = express.Router()
const User = require("../models/users.model.js")

// get routes

router.get("/", async(req, res) => {
    try {
        const allUser = await User.find()
        res.json(allUser)
    } catch (error) {
        res.status(500).json({
            message : "Can not get data",
            error: error.message
        })
    }
})


// post routes 
router.post("/create", async (req, res) => {
   try {
     const {username, age, gender, password} = req.body;
     const newUser = new User({
        username,
        age,
        password,
        gender
     })

     await newUser.save();

     res.status(201).json({
        message: "User Created Successfully",
     })

   } catch (error) {
    res.status(500).json({
        message: "User not created", 
        error : error.message
    })
   }


})

module.exports = router;
