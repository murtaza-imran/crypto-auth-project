import dotenv from "dotenv";

// ✅ LOAD ENV VARIABLES
dotenv.config();

export const DB = process.env.DB || "";
export const PORT = parseInt(process.env.PORT || "9000", 10);
export const JWT_KEY = process.env.JWT_KEY || "dosomework";
export const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
export const EMAIL_USER = process.env.EMAIL_USER || "";
export const EMAIL_PASS = process.env.EMAIL_PASS || "";

if (!DB || !JWT_KEY) {
  console.error("❌ DB or JWT_KEY missing in .env");
  process.exit(1);
}

if (!EMAIL_USER || !EMAIL_PASS) {
  console.warn("⚠️ Email not configured! OTP emails won't work.");
}
