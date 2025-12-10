const foodPartnerModel = require("../models/foodpartner_model")
const foodItemModel = require("../models/food.model")

async function getFoodPartnerById(req, res) {
    const foodPartnerId = req.params.id

    const foodPartner = await foodPartnerModel.findById(foodPartnerId)
    const foodItemsByFoodPartner = await foodItemModel.find({ foodPartner: foodPartnerId })


    if (!foodPartner) {
        return res.status(404).json({
            message: "Food Partner not found"
        })
    }

    return res.status(200).json({
        message: "Food Partner found",
        foodPartner: {
            ...foodPartner.toObject(),
            foodItems: foodItemsByFoodPartner.map((foodItem) => foodItem.toObject())
        }
    })
}

module.exports = {
    getFoodPartnerById

}