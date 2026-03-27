require("dotenv").config({ path: require("path").resolve(__dirname, "../../.env") });
const nodemailer = require("nodemailer");

// Maps carrier names to their email-to-SMS gateway domains
const CARRIER_GATEWAYS = {
  att:       "txt.att.net",
  tmobile:   "tmomail.net",
  verizon:   "vtext.com",
  sprint:    "messaging.sprintpcs.com",
  boost:     "sms.myboostmobile.com",
  cricket:   "sms.cricketwireless.net",
  metro:     "mymetropcs.com",
  uscellular:"email.uscc.net",
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

// to: phone number string, e.g. "5551234567"
// carrier: key from CARRIER_GATEWAYS, defaults to "att"
const sendSMS = (to, message, carrier = "att") => {
  const gateway = CARRIER_GATEWAYS[carrier] || CARRIER_GATEWAYS.att;
  const digits = to.replace(/\D/g, "").slice(-10); // strip to 10 digits
  const smsEmail = `${digits}@${gateway}`;

  return transporter.sendMail({
    from: process.env.EMAIL,
    to: smsEmail,
    subject: "",
    text: message,
  }).then(() => {
    console.log(`📱 SMS sent to ${smsEmail}`);
  }).catch(err => {
    console.error(`📱 SMS failed to ${smsEmail}:`, err.message);
  });
};

module.exports = sendSMS;
