import express from "express";
import multer from "multer";
import Document from "../models/Document.js";
import { extractTextFromFile } from "../utils/extractText.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/upload", authenticate, upload.single("file"), async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Only admin can upload" });
  const text = await extractTextFromFile(req.file);
  await Document.create({ name: req.file.originalname, content: text, uploadedBy: req.user.username });
  res.json({ message: "File uploaded & processed" });
});

router.delete("/:id", authenticate, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ error: "Only admin can delete" });
  await Document.findByIdAndDelete(req.params.id);
  res.json({ message: "File deleted" });
});

export default router;