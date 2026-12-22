import mongoose from "mongoose";
import Enquiry from "../models/enquiry.js";
import Service from "../models/service.js";
import Year from "../models/year.js";
import Make from "../models/make.js";
import Model from "../models/model.js";
import Part from "../models/part.js";
import sendMail from "../utils/nodemailer.js";
import { generateRefId, isValidEmail } from "../utils/helpers.js";

export const createEnquiry = async (req, res) => {
  try {
    const data = req.body?.part || req.body || {};
    const year = String(data.year || "").trim();
    const make = String(data.make || "").trim();
    const model = String(data.model || "").trim();
    const part = String(data.part || "").trim();
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const comment = String(data.comment || data.notes || "").trim();
    const tracking = data.tracking && typeof data.tracking === "object" ? data.tracking : {};
    const pageUrl = String(data.pageUrl || "").trim();
    const honey = String(data._honey || "").trim();

    if (honey) {
      return res.json({ enquiry: { id: "AFF-OK" } });
    }

    if (!year || !make || !model || !name || !email || !phone) {
      return res.status(400).send("Please fill all required fields");
    }
    if (!isValidEmail(email)) {
      return res.status(400).send("Invalid email address");
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return res.status(400).send("Please enter a valid 10-digit phone number");
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).send("Database not connected. Please configure MONGO_URL.");
    }

    const foundYear = await Year.findOne({ year });
    if (!foundYear) return res.status(400).send("Invalid Year");
    const foundMake = await Make.findOne({ make });
    if (!foundMake) return res.status(400).send("Invalid Make");
    const foundModel = await Model.findOne({ make, model });
    if (!foundModel) return res.status(400).send("Invalid Model");
    if (part) {
      const foundPart = await Part.findOne({ part });
      if (!foundPart) return res.status(400).send("Invalid Part");
    }

    const enquiry = await Enquiry.create({
      year,
      make,
      model,
      part,
      name,
      email,
      phone,
      comment,
    });

    await sendMail({
      refId: enquiry.id || generateRefId(),
      leadType: "Auto Part Quote (Meta Ads Site)",
      name,
      email,
      phone,
      year,
      make,
      model,
      part: part || "N/A",
      service: "N/A",
      notes: comment,
      tracking,
      pageUrl,
    });

    return res.status(200).json({ enquiry });
  } catch (error) {
    console.error("Quote enquiry failed:", error.message);
    return res.status(400).send(error.message || "Failed to post enquiry");
  }
};

export const createServiceEnquiry = async (req, res) => {
  try {
    const data = req.body?.enquiry || req.body || {};
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const service = String(data.service || "").trim();
    const comment = String(data.comment || data.message || "").trim();
    const tracking = data.tracking && typeof data.tracking === "object" ? data.tracking : {};
    const pageUrl = String(data.pageUrl || "").trim();
    const honey = String(data._honey || "").trim();

    if (honey) {
      return res.json({ enquiry: { id: "AFF-OK" } });
    }

    if (!name || !email || !phone || !service) {
      return res.status(400).send("Please fill all required fields");
    }
    if (!isValidEmail(email)) {
      return res.status(400).send("Invalid email address");
    }
    if (phone.replace(/\D/g, "").length < 10) {
      return res.status(400).send("Please enter a valid 10-digit phone number");
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(503).send("Database not connected. Please configure MONGO_URL.");
    }

    const foundService = await Service.findOne({ service });
    if (!foundService) return res.status(400).send("Service not found");

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      comment,
      service,
    });

    await sendMail({
      refId: enquiry.id || generateRefId(),
      leadType: "Contact / Support Message",
      name,
      email,
      phone,
      year: "N/A",
      make: "N/A",
      model: "N/A",
      part: "N/A",
      service,
      notes: comment,
      tracking,
      pageUrl,
    });

    return res.status(200).json({ enquiry });
  } catch (error) {
    console.error("Contact enquiry failed:", error.message);
    return res.status(400).send(error.message || "Failed to post service request");
  }
};

export const getEnquiry = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).send("Database not connected");
    }
    const { id } = req.params;
    if (!id) return res.status(400).send("Enquiry ID is invalid");
    const enquiry = await Enquiry.findOne({ id }).select(
      "id year make model part service name email phone comment closed"
    );
    if (!enquiry) return res.status(404).send("Enquiry not found");
    return res.json({ enquiry });
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get enquiry");
  }
};
