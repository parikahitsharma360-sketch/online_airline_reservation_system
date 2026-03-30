// controller / authController.js //
const user = require('../models/userModel');
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');

// register //
exports.register = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        // password hashing //
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await user.create({name, email, password: hashedPassword});
        res.json({success: true, message: "user registered"});

    }catch(error) {
        res.status(500).json({success: false, message: error.message});

    }
};

// login //
exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await user.findOne({email});
        if(!user) { 
            return res.status(400).json({success: false, message: 'user not found'}); 
        }
        // compare password //
        const isMatch = await bcrypt.compare(password, user.password);
        if(!match) {
            return res.status(400).json({success: false, message: 'invalid password'});

        }
        // create token //
        const token = jwt.sign(
            {id: user_id},
            "secret_key",
            {expiresIn: "1d"}
        );

        res.json({success: true, token});
        
        }catch(error) {
            res.status(500).json({success: false, message: error.message});
        }
};