const express = require("express");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);

const { protect } = require("../middleware/authMiddleware");

router.get("/profile", protect, (req, res) => {
    return res.status(200).json({
        message: "Profile fetched successfully",
        user: req.user
    });
});

module.exports = router;