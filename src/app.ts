import express, { Request, Response } from "express";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import bcrypt from "bcryptjs";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 9000;

// --------------------
// Types
// --------------------
interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

// --------------------
// In-memory stores
// --------------------
let users: User[] = [];
const otpStore: { [email: string]: string } = {};

// --------------------
// Nodemailer setup
// --------------------
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// --------------------
// Routes
// --------------------

// Signup route
app.post("/signup", async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Option 2: Overwrite existing user
    const existingIndex = users.findIndex((u) => u.email === email);
    if (existingIndex !== -1) {
      users[existingIndex] = {
        firstName,
        lastName,
        email,
        password: hashedPassword,
      };
    } else {
      users.push({ firstName, lastName, email, password: hashedPassword });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;

    // Send email
    await transporter.sendMail({
      from: `"Crypto App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your OTP Code",
      html: `<p>Your OTP code is <b>${otp}</b></p>`,
    });

    console.log(`✅ OTP sent to ${email}: ${otp}`);

    return res.json({ email, message: "Signup successful. OTP sent!" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Verify OTP
app.post("/verify-otp", (req: Request, res: Response) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    if (otpStore[email] !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // ✅ OTP verified
    delete otpStore[email];
    return res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Signin
app.post("/signin", async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = users.find((u) => u.email === email);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    return res.json({ message: "Signin successful", email: user.email });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Default route
app.get("*", (_req: Request, res: Response) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on PORT ${PORT}`));
