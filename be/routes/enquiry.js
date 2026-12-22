import express from "express";
import mongoose from "mongoose";
import {
  getMakeModels,
  getMakes,
  getParts,
  getServices,
  getYears,
} from "../controllers/catalog.js";
import {
  createEnquiry,
  createServiceEnquiry,
  getEnquiry,
} from "../controllers/enquiry.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    emailConfigured: Boolean(process.env.EMAIL_APP_PASSWORD),
  });
});

// Public catalog read endpoints (same as Z-Web)
router.get("/years", getYears);
router.get("/makes", getMakes);
router.get("/models/:make", getMakeModels);
router.get("/parts", getParts);
router.get("/services", getServices);

// Public enquiry endpoints (same as Z-Web)
router.post("/parts-enquiry/new", createEnquiry);
router.post("/parts-service-enquiry/new", createServiceEnquiry);
router.get("/parts-enquiry/:id", getEnquiry);

export default router;
