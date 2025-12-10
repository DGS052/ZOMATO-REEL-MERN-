const userModel = require("../models/user.model")
const foodPartnerModel = require("../models/foodpartner_model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

async function registerUser(req, res) {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const isUserAlreadyExists = await userModel.findOne({
            email
        })

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: 'User already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            fullName,
            email,
            password: hashedPassword
        })

        const token = jwt.sign({
            id: user._id
        }, process.env.JWT_SECRET)

        res.cookie("token", token)

        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        })
    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: error.message });
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(200).json({
            message: "Logged in successfully",
            user: {
                _id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Logged out successfully"
    })
}

async function registerFoodPartner(req, res) {
    try {
        const { name, email, password, contactName, phone, address } = req.body;

        const isUserAlreadyExists = await foodPartnerModel.findOne({ email })

        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: 'Food partner account already exists'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const foodPartner = await foodPartnerModel.create({
            name,
            email,
            password: hashedPassword,
            contactName,
            phone,
            address
        })

        const token = jwt.sign({
            id: foodPartner._id
        }, process.env.JWT_SECRET)

        res.cookie("token", token)

        res.status(201).json({
            message: "Food partner registered successfully",
            foodPartner: {
                _id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email,
                contactName: foodPartner.contactName,
                phone: foodPartner.phone,
                address: foodPartner.address
            }
        })
    } catch (error) {
        console.error("Register Food Partner Error:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

async function loginFoodPartner(req, res) {
    const { email, password } = req.body;
    console.log("Login attempt for:", email);

    try {
        const foodPartner = await foodPartnerModel.findOne({ email });

        if (!foodPartner) {
            console.log("Partner not found in DB");
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, foodPartner.password);

        if (!isMatch) {
            console.log("Password mismatch");
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: foodPartner._id }, process.env.JWT_SECRET);

        res.cookie("token", token);

        res.status(200).json({
            message: "Logged in successfully",
            foodPartner: {
                _id: foodPartner._id,
                name: foodPartner.name,
                email: foodPartner.email
            }
        });
    } catch (error) {
        console.error("Error in loginFoodPartner:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

function logoutFoodPartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Logged out successfully"
    })
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodPartner
}