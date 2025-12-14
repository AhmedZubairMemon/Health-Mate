import express from "express";
import multer from "multer";
import cloudinary from "../utils/cloudinary.js";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const fileBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
    
    console.log("Uploading file to Cloudinary...");  // log
    const uploaded = await cloudinary.uploader.upload(fileBase64, { folder: "healthmate_uploads" });
    console.log("Upload success:", uploaded.secure_url);  // log

    res.json({ success: true, url: uploaded.secure_url });
  } catch (err) {
    console.error("Upload error:", err);  // detailed log
    res.status(500).json({ success: false, message: "Upload error" });
  }
});

export default router;