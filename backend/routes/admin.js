const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const User = require("../models/User");
const Alert = require("../models/Alert");
const Contact = require("../models/Contact");

/* ---------------------------------------------------------
   GET ALL USERS (admin only)
----------------------------------------------------------*/
router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password -refreshTokens");
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch users" });
  }
});

/* ---------------------------------------------------------
   UPDATE USER ROLE
----------------------------------------------------------*/
router.put("/user/role/:id", auth, admin, async (req, res) => {
  try {
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ msg: "Invalid role" });
    }

    const updated = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    ).select("-password -refreshTokens");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: "Failed to update role" });
  }
});

/* ---------------------------------------------------------
   DELETE USER
----------------------------------------------------------*/
router.delete("/user/:id", auth, admin, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Contact.deleteMany({ user: req.params.id });
    await Alert.deleteMany({ user: req.params.id });

    res.json({ msg: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Failed to delete user" });
  }
});

/* ---------------------------------------------------------
   VIEW ALL ALERTS
----------------------------------------------------------*/
router.get("/alerts", auth, admin, async (req, res) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch alerts" });
  }
});

module.exports = router;
