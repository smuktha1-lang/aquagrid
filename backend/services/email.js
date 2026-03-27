const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
 service: "gmail",
 auth: {
   user: process.env.EMAIL,
   pass: process.env.EMAIL_PASS
 }
});

const sendEmail = (to, message) => {
 return transporter.sendMail({
   from: process.env.EMAIL,
   to,
   subject: "AquaGrid Alert",
   text: message
 });
};

module.exports = sendEmail;
