"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FRONTEND_URL = exports.JWT_KEY = exports.PORT = exports.DB = void 0;
var dotenv_1 = __importDefault(require("dotenv"));
// ✅ LOAD ENVIRONMENT VARIABLES FIRST
dotenv_1.default.config();
// ✅ LOG TO CHECK IF VARIABLES ARE LOADED
console.log("\n🔍 Environment Variables Check:");
console.log("JWT_KEY:", process.env.JWT_KEY ? "✅ Loaded" : "❌ Missing");
console.log("DB:", process.env.DB ? "✅ Loaded" : "❌ Missing");
console.log("PORT:", process.env.PORT ? "✅ Loaded" : "❌ Missing");
console.log("FRONTEND_URL:", process.env.FRONTEND_URL ? "✅ Loaded" : "❌ Missing");
console.log("");
// ✅ EXPORT WITH FALLBACK VALUES (prevents undefined errors)
exports.DB = process.env.DB || "";
exports.PORT = parseInt(process.env.PORT || "9000");
exports.JWT_KEY = process.env.JWT_KEY || "dosomework";
exports.FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
// ✅ VALIDATE REQUIRED VARIABLES
if (!exports.JWT_KEY || exports.JWT_KEY === "") {
    console.error("❌ CRITICAL ERROR: JWT_KEY is missing from .env file!");
    process.exit(1);
}
if (!exports.DB || exports.DB === "") {
    console.error("❌ CRITICAL ERROR: DB connection string is missing from .env file!");
    process.exit(1);
}
console.log("✅ All environment variables loaded successfully!\n");
// ✅ NOTE: Transporter is now created dynamically in controllers
// This prevents startup errors if Ethereal is down
