import express from "express";
import multer from "multer";
import { getMembers, getMemberById, createMember } from "../controllers/memberController.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

router.get("/", getMembers);
router.get("/:id", getMemberById);
router.post("/", upload.single("image"), createMember);

export default router;
