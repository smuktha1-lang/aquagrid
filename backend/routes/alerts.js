const express = require("express");
const router = express.Router();
const Subscriber = require("../models/subscriber");

router.post("/subscribe", async (req, res) => {
 const { email, phone, carrier, location } = req.body;

 try {
   const user = new Subscriber({ email, phone, carrier, location });
   await user.save();
   res.json({ message: "Subscribed successfully" });
 } catch (err) {
   res.status(500).json({ error: err.message || "Failed to save" });
 }
});

module.exports = router;

