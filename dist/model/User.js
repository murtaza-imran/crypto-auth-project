"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var mongoose_1 = require("mongoose");
var UserSchema = new mongoose_1.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isUserVerified: { type: Boolean, default: false },
    verifyToken: { type: String }, // ✅ FIXED TYPO
}, {
    timestamps: true, // ✅ ADDS createdAt and updatedAt
});
// ✅ ADD INDEX FOR FASTER EMAIL LOOKUPS
UserSchema.index({ email: 1 });
exports.default = (0, mongoose_1.model)("User", UserSchema);
