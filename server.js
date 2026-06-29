import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

// Mount all chat routes under /api
app.use("/api", chatRoutes);

app.get("/", (req, res) => {
  res.send("server is running now!");
});

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
