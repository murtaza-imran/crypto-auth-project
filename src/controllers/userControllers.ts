import { RequestHandler } from "express";
import createHttpError from "http-errors";
import User from "../model/User";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_KEY } from "../config";
import { sendOtpEmail } from "../utils/sendOtp";

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ================== SIGNUP ==================
export const signupUser: RequestHandler = async (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    const otp = generateOTP();

    if (user) {
      user.firstName = firstName;
      user.lastName = lastName;
      user.password = await bcrypt.hash(password, 8);
      user.otp = await bcrypt.hash(otp, 8);
      user.otpExpire = new Date(Date.now() + 10 * 60 * 1000);
      user.isUserVerified = false;

      await user.save();
      await sendOtpEmail(email, otp);

      return res.json({ message: "OTP sent to your email! Please verify.", email: user.email });
    }

    user = new User({
      firstName,
      lastName,
      email,
      password: await bcrypt.hash(password, 8),
      otp: await bcrypt.hash(otp, 8),
      otpExpire: new Date(Date.now() + 10 * 60 * 1000),
      isUserVerified: false,
    });

    await user.save();
    await sendOtpEmail(email, otp);

    res.json({ message: "Signup successful! Verification email sent.", email: user.email });
  } catch (error) {
    next(error);
  }
};

// ================== VERIFY OTP ==================
export const verifyOtp: RequestHandler = async (req, res, next) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return next(createHttpError(404, "User not found"));
    if (user.isUserVerified) return next(createHttpError(400, "User already verified"));
    if (!user.otp || !user.otpExpire) return next(createHttpError(400, "OTP not generated"));
    if (user.otpExpire < new Date()) return next(createHttpError(400, "OTP expired"));

    const isValidOtp = await bcrypt.compare(otp, user.otp);
    if (!isValidOtp) return next(createHttpError(400, "Invalid OTP"));

    user.isUserVerified = true;
    user.otp = undefined;
    user.otpExpire = undefined;

    await user.save();
    res.json({ message: "Email verified successfully!" });
  } catch (error) {
    next(error);
  }
};

// ================== RESEND OTP ==================
export const resendOtp: RequestHandler = async (req, res, next) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return next(createHttpError(404, "User not found"));
    if (user.isUserVerified) return next(createHttpError(400, "User already verified"));

    const otp = generateOTP();
    user.otp = await bcrypt.hash(otp, 8);
    user.otpExpire = new Date(Date.now() + 10 * 60 * 1000);
    await user.save();

    await sendOtpEmail(email, otp);
    res.json({ message: "OTP resent successfully!" });
  } catch (error) {
    next(error);
  }
};

// ================== SIGNIN ==================
export const signinUser: RequestHandler = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return next(createHttpError(404, "User not found"));
    if (!user.isUserVerified) return next(createHttpError(406, "User not verified. Please verify your email."));

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return next(createHttpError(401, "Invalid password"));

    const token = jwt.sign(
      { userId: user._id, email: user.email, firstName: user.firstName, lastName: user.lastName },
      JWT_KEY,
      { expiresIn: "7d" }
    );

    res.cookie("jwt", token, { httpOnly: true });
    res.json({ token, firstName: user.firstName, lastName: user.lastName });
  } catch (error) {
    next(error);
  }
};
