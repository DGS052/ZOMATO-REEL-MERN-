const express = require('express');
const router = express.Router();
const foodController = require("../controllers/food.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const multer = require("multer")



const upload = multer({
    storage: multer.memoryStorage()
})

// Public feed route - Must be before /:id
router.get('/feed', foodController.getAllFood);

//*POST /api/food/protected
router.post('/', authMiddleware.authFoodPartnerMiddleware,
    upload.single("video"),
    foodController.createFood)

//*GET /api/food/protected
router.get('/', authMiddleware.authFoodPartnerMiddleware,
    foodController.getFoodItems)

//*GET /api/food/:id
//*GET /api/food/:id
router.get("/:id",
    authMiddleware.authUserMiddleware,
    foodController.getFoodItem)

//*POST /api/food/like/:id
router.post("/like/:id",
    authMiddleware.authUserMiddleware,
    foodController.likeFood)




//Get /api/food-partner/:id */
router.get("/food-partner/:id",
    authMiddleware.authUserMiddleware,
    foodController.getFoodPartnerById)


//Get /api/food/like/:id
router.post('/save/:id', authMiddleware.authUserMiddleware, foodController.saveFood)


module.exports = router;