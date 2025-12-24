import { Router } from "express";
import { signupUser, signinUser, verifyOtp, resendOtp } from "../controllers/userControllers";

const router = Router();

// Root-level routes
router.post("/signup", signupUser);
router.post("/signin", signinUser);
router.post("/verify-otp", verifyOtp);
router.post("/resend-otp", resendOtp);

export default router;
