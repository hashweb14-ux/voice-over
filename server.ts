import express from "express";
import path from "path";
import dotenv from "dotenv";
import { ttsRouter } from "./server/tts.ts";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "15mb" }));
app.use("/api", ttsRouter);

// Serve static build in production
const distPath = path.resolve(process.cwd(), "dist");
app.use(express.static(distPath));

app.get("*", (_req, res) => {
  res.sendFile(path.resolve(distPath, "index.html"));
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`ElevenVibes Server running at http://0.0.0.0:${PORT}`);
});
