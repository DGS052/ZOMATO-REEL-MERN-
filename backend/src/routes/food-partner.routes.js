const express = require("express")
const router = express.Router()
const foodPartnerController = require("../controllers/food-partner.controller")
const authMiddleware = require("../middlewares/auth.middleware")


//api/food-partner/login

router.get("/:id",
    // Made public as per user requirement for profile access
    foodPartnerController.getFoodPartnerById
)





module.exports = router

