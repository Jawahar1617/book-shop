const nodemailer = require('nodemailer');

const sendEmail = async ({ to, subject, html }) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const mailOptions = {
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html
  };

  await transporter.sendMail(mailOptions);
};

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const otpEmailTemplate = (otp, name) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; background: #0d0d2b; margin: 0; padding: 0; }
    .container { max-width: 600px; margin: 40px auto; background: #1a1a3e; border-radius: 16px; overflow: hidden; border: 1px solid #6B21A8; }
    .header { background: linear-gradient(135deg, #6B21A8, #3b0764); padding: 40px; text-align: center; }
    .header h1 { color: #fff; margin: 0; font-size: 28px; }
    .header p { color: #c084fc; margin: 8px 0 0; }
    .body { padding: 40px; text-align: center; }
    .body p { color: #e2e8f0; font-size: 16px; line-height: 1.6; }
    .otp-box { background: linear-gradient(135deg, #6B21A8, #7c3aed); border-radius: 12px; padding: 20px 40px; display: inline-block; margin: 24px 0; }
    .otp-code { color: #fff; font-size: 42px; font-weight: bold; letter-spacing: 12px; }
    .footer { background: #0d0d1f; padding: 20px; text-align: center; }
    .footer p { color: #6b7280; font-size: 13px; margin: 0; }
    .warning { color: #f87171; font-size: 14px; margin-top: 16px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📚 Book Publishing CMS</h1>
      <p>Password Reset Verification</p>
    </div>
    <div class="body">
      <p>Hello <strong style="color:#c084fc">${name}</strong>,</p>
      <p>You requested to reset your password. Use the OTP below to verify your identity.</p>
      <div class="otp-box">
        <div class="otp-code">${otp}</div>
      </div>
      <p>This OTP is valid for <strong style="color:#c084fc">10 minutes</strong> only.</p>
      <p class="warning">⚠️ If you didn't request this, please ignore this email and your password will remain unchanged.</p>
    </div>
    <div class="footer">
      <p>© 2024 Book Publishing CMS. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

module.exports = { sendEmail, generateOTP, otpEmailTemplate };