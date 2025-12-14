import express from "express";
import { getChat, postChat } from "../controllers/chat.js";

const router = express.Router();

router.get("/:userId",getChat)
router.post("/add",postChat)

export default router;