const foodModel = require("../models/food.model")
const storageService = require("../services/storage.service")
const likesModel = require("../models/likes.model")
const saveModel = require("../models/save.models")
const { v4: uuidv4 } = require("uuid")

async function createFood(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Video file is required" })
        }

        const fileUploadResult = await storageService.uploadFile(
            req.file.buffer,
            uuidv4()
        )

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner.id
        })

        res.status(201).json({
            message: "Food item created successfully",
            foodItem: foodItem
        })
    } catch (err) {
        console.log("Error creating food item:", JSON.stringify(err, Object.getOwnPropertyNames(err)));
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({ foodPartner: req.foodPartner.id })
        res.status(200).json({
            message: "Food items fetched successfully",
            foodItems: foodItems
        })
    } catch (err) {
        console.log("Error fetching food items:", err)
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function getAllFood(req, res) {
    try {
        const foodItems = await foodModel.find().populate("foodPartner")
        res.status(200).json({
            message: "Food feed fetched successfully",
            foodItems: foodItems
        })
    } catch (err) {
        console.log("Error fetching feed:", err)
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function repairFoodData(req, res) {
    try {
        const foodPartnerModel = require("../models/foodpartner_model");
        const partner = await foodPartnerModel.findOne();

        if (!partner) {
            return res.status(404).json({ message: "No partners found to assign data to" })
        }

        const result = await foodModel.updateMany(
            { $or: [{ foodPartner: { $exists: false } }, { foodPartner: null }] },
            { $set: { foodPartner: partner._id } }
        )

        res.status(200).json({
            message: "Legacy data repaired",
            updatedCount: result.modifiedCount,
            assignedTo: partner.name
        })
    } catch (err) {
        console.log("Error repairing data:", err)
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function getFoodItem(req, res) {
    try {
        const { id } = req.params
        const foodItem = await foodModel.findById(id).populate("foodPartner")

        if (!foodItem) {
            return res.status(404).json({ message: "Food item not found" })
        }

        res.status(200).json({
            message: "Food item fetched successfully",
            foodItem: foodItem
        })
    } catch (err) {
        console.log("Error fetching food item:", err)
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function getFoodPartnerById(req, res) {
    try {
        const { id } = req.params
        const foodPartnerModel = require("../models/foodpartner_model")
        const partner = await foodPartnerModel.findById(id)

        if (!partner) {
            return res.status(404).json({ message: "Food Partner not found" })
        }

        const foodItems = await foodModel.find({ foodPartner: id })

        res.status(200).json({
            message: "Partner fetched successfully",
            partner: partner,
            foodItems: foodItems
        })
    } catch (err) {
        console.log("Error fetching partner:", err)
        res.status(500).json({ message: "Internal server error", error: err.message })
    }
}

async function likeFood(req, res) {
    try {
        const { id } = req.params;
        const foodId = id;
        const user = req.user;

        // const alreadyLiked = await likesModel.findOne({
        //     user: user.id,
        //     food: foodId
        // });

        // if (alreadyLiked) {
        //     return res.status(400).json({ message: "You have already liked this food" });
        // }

        await likesModel.create({
            user: user.id,
            food: foodId
        });

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likeCount: 1 }
        });

        return res.status(200).json({
            message: "Food liked successfully"
        });

    } catch (err) {
        console.log("Error liking food:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

async function saveFood(req, res) {
    try {
        const { id } = req.params;
        const foodId = id;
        const user = req.user;

        // Check if already saved
        const isAlreadySaved = await saveModel.findOne({
            user: user.id,
            food: foodId
        });

        if (isAlreadySaved) {
            return res.status(400).json({ message: "You have already saved this food" });
        }

        await saveModel.create({
            user: user.id,
            food: foodId
        });

        return res.status(200).json({ message: "Food saved successfully" });

    } catch (err) {
        console.log("Error saving food:", err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

module.exports = {
    createFood,
    getFoodItems,
    getAllFood,
    repairFoodData,
    getFoodItem,
    getFoodPartnerById,
    likeFood,
    saveFood
}