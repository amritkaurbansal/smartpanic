const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,  
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendMail(to, subject, text) {
  return await transporter.sendMail({
    from: `"Smart Panic" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text
  });
}

module.exports = sendMail;