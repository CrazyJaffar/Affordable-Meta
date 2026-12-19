import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import compression from "compression";
import cors from "cors";
import dotenv from "dotenv";
import enquiryRoutes from "./routes/enquiry.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const app = express();

app.use(compression());
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ limit: "2mb", extended: true }));

app.use("/api", enquiryRoutes);

// Serve built React app in production (matches Z-Web's fe/build convention)
if (process.env.NODE_ENV === "production") {
  const buildPath = path.join(rootDir, "fe", "build");
  app.use(express.static(buildPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
  });
} else {
  app.get("/", (req, res) => {
    res.send("API is running (no database required)...");
  });
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT} (DB: none, Mail: ${process.env.EMAIL_APP_PASSWORD ? "configured" : "missing EMAIL_APP_PASSWORD"})`);
});
