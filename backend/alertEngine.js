
require("dotenv").config({ path: require("path").resolve(__dirname, "../.env") });
const Subscriber = require("./models/subscriber");
const sendEmail = require("./services/email");
const sendSMS = require("./services/sms");

const checkAndSendAlerts = async () => {
 const users = await Subscriber.find();

 // Simulated condition (you can connect to your data later)
 const riskLevel = "critical";

 if (riskLevel === "high" || riskLevel === "critical") {
   users.forEach(user => {
     sendEmail(user.email, "⚠️ AquaGrid Alert: High environmental risk detected in your area.");

     if (user.phone) {
       sendSMS(user.phone, "⚠️ AquaGrid: High risk detected near you.", user.carrier);
     }
   });
 }
};

setInterval(checkAndSendAlerts, 6000000); // every 1hr mins

