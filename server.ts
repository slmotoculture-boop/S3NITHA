import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API endpoint for form submissions
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, message } = req.body;

      // Server-side input validation
      if (!name || !name.trim()) {
        return res.status(400).json({ error: "Your Name is a required field." });
      }
      if (!email || !email.trim()) {
        return res.status(400).json({ error: "Email Address is a required field." });
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return res.status(400).json({ error: "Please enter a valid email address style (e.g. user@example.com)." });
      }
      if (!message || !message.trim()) {
        return res.status(400).json({ error: "Project Inquiry feedback is a required field." });
      }

      // Check environment variables securely before initialization
      const smtpUser = process.env.SMTP_USER;
      const smtpPass = process.env.SMTP_PASS;

      if (!smtpUser || !smtpPass) {
        console.warn("SMTP configuration credentials (SMTP_USER/SMTP_PASS) are missing from current environment variables.");
        return res.status(503).json({ 
          error: "SMTP credentials are not configured on this server. Please add SMTP_USER and SMTP_PASS variables to start utilizing the email feature." 
        });
      }

      const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
      const smtpPort = parseInt(process.env.SMTP_PORT || "587", 10);
      const receiverEmail = process.env.RECEIVER_EMAIL || "swifta1967@gmail.com";

      console.log(`Routing client proposal through SMTP server: ${smtpHost}:${smtpPort}...`);

      // Lazy-initialization of transporter
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465, // true for port 465, false for 587/25
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      // Verify connection config
      try {
        await transporter.verify();
      } catch (verifyError: any) {
        console.error("Nodemailer SMTP Transporter connection test failed:", verifyError);
        const isAuthError = verifyError.message?.includes("535") || verifyError.code === "EAUTH";
        const hint = isAuthError 
          ? " (Hint: Please ensure you are using a 16-character Google 'App Password' instead of your regular account password. Google blocks standard passwords for security unless an App Password is generated)." 
          : "";
        return res.status(500).json({
          error: `Failed to connect with SMTP Server: ${verifyError.message || "Authentication rejected"}.${hint}`
        });
      }

      // Formulate mail content exactly as specified in the rules
      const textBody = `New Client Inquiry\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nProject Inquiry:\n${message.trim()}`;

      const mailOptions = {
        from: `"${name.trim()} via AI Agent" <${smtpUser}>`, // Authenticated user
        to: receiverEmail,
        replyTo: email.trim(), // Keep contact email in reply-to so direct replies go back to them
        subject: `New Client Inquiry from ${name.trim()}`,
        text: textBody,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log(`Telemetry: Email sent successfully! MessageID: ${info.messageId}`);

      return res.status(200).json({ 
        success: true, 
        message: "Your message has been successfully compiled and sent. Thank you!" 
      });

    } catch (generalError: any) {
      console.error("Internal Server failure or network error in /api/contact:", generalError);
      return res.status(500).json({ 
        error: generalError.message || "An unhandled exception occurred in the email transfer queue." 
      });
    }
  });

  // Mount Vite development middleware or fallback statics
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express container server is running locally on port ${PORT}`);
  });
}

startServer();
