import { Schema, model } from "mongoose";

const userSchema = new Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isUserVerified: { type: Boolean, default: false },
  otp: { type: String },
  otpExpire: { type: Date },
});

export default model("User", userSchema);
