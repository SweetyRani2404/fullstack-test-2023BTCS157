import { transporter } from "../config/emailConfig.js";
import dotenv from 'dotenv'
dotenv.config()

// Send contact form email (fashion brand)
export const sendContactEmail = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    // Send confirmation email to user
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Thanks for reaching out to NOIR Studio',
      html: `
        <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f0c0d; color: #eae6df;">
          <div style="background: #1b1416; padding: 28px 30px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.08)">
            <div style="display:inline-flex;align-items:center;gap:10px;">
              <span style="display:inline-block;height:10px;width:10px;background:#f7c35f"></span>
              <span style="font-weight:700;letter-spacing:0.18em;text-transform:uppercase;">NOIR STUDIO</span>
            </div>
          </div>
          <div style="padding: 28px 30px;">
            <h2 style="margin:0 0 8px 0; font-size:24px; color:#eae6df;">Hello ${name},</h2>
            <p style="margin:0 0 16px 0; color:#c9c4bc; line-height:1.6">Thank you for contacting <strong>NOIR Studio</strong>. We’ve received your message and our team will get back to you within 24 hours.</p>

            <div style="background:#151013; border:1px solid rgba(255,255,255,0.08); border-radius:12px; padding:16px 18px; margin:18px 0;">
              <h3 style="margin:0 0 10px 0; font-size:14px; letter-spacing:0.08em; text-transform:uppercase; color:#f7c35f;">Your Inquiry</h3>
              <p style="margin:4px 0;color:#eae6df"><strong>Subject:</strong> ${subject}</p>
              <p style="margin:4px 0;color:#eae6df"><strong>Message:</strong> ${message}</p>
              <p style="margin:4px 0;color:#c9c4bc"><strong>Phone:</strong> ${phone}</p>
            </div>

            <p style="margin:0;color:#c9c4bc">If your request is about personal styling, editorial shoots, or custom tailoring, a stylist will follow up with look‑book suggestions and available slots.</p>

            <p style="margin:22px 0 0 0; color:#c9c4bc">Warm regards,<br/><strong>Team NOIR</strong></p>
          </div>
          <div style="text-align:center; padding:18px 30px; border-top:1px solid rgba(255,255,255,0.08); color:#9a948b; font-size:12px;">© ${new Date().getFullYear()} NOIR Studio. All rights reserved.</div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Email sent successfully!"
    });

  } catch (error) {
    console.error('Error sending contact email:', error);
    res.status(500).json({
      success: false,
      message: "Failed to send email. Please try again later.",
      error: error.message
    });
  }
};