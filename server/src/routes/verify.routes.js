import express from "express";
import { verifyNews } from "../controllers/verify.controller.js";

const router = express.Router();

router.post("/", verifyNews);

export default router;
