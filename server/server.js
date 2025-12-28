import express from "express";
import cors from "cors";
import verifyRoutes from "./src/routes/verify.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/verify", verifyRoutes);

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`✅ VeriLens backend running on port ${PORT}`);
});
