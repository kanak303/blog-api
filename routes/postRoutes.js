import express from "express";
import { createPost, getPosts } from "../controllers/postControllers.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createPost);
router.get("/", getPosts);

export default router;
