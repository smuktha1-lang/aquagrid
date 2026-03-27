const mongoose = require("mongoose");

const SubscriberSchema = new mongoose.Schema({
 email: String,
 phone: String,
 carrier: { type: String, default: "att" },
 location: String,
 createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Subscriber", SubscriberSchema);

