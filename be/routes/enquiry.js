import express from "express";
import { createEnquiry, createServiceEnquiry } from "../controllers/enquiry.js";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    ok: true,
    emailConfigured: Boolean(process.env.EMAIL_APP_PASSWORD),
    database: "none",
  });
});

router.post("/parts-enquiry/new", createEnquiry);
router.post("/parts-service-enquiry/new", createServiceEnquiry);

export default router;
