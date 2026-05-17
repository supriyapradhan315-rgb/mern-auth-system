const express = require("express");

const router = express.Router();

const {
  register,
  login,
} = require("../controllers/authController");

const authMiddleware = require(
  "../middleware/authMiddleware"
);


// public routes
router.post("/register", register);

router.post("/login", login);


// protected route
router.get(
  "/profile",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Protected Route",
      user: req.user,
    });
  }
);

module.exports = router;