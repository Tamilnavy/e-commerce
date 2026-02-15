const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");

const router = express.Router();
const { protect } = require("../middleware/authMiddleware");

router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});


// ////////////
const logoutUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.token = null;
    await user.save();

    res.json({ message: "Logged out successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// //////////////

const { adminOnly } = require("../middleware/roleMiddleware");

router.get("/admin-test", protect, adminOnly, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", protect, logoutUser);


module.exports = router;
