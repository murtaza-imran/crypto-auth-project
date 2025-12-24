import { Router } from "express";
import {
  exampleController,
  createExample,
} from "../controllers/exampleControllers";

const router = Router();

// ✅ GET route - returns example data
router.get("/", exampleController);

// ✅ POST route - creates example (if needed)
router.post("/", createExample);

export default router;
