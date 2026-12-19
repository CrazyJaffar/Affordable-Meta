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
    const notes = String(data.notes || data.comment || "").trim();
    const tracking = data.tracking && typeof data.tracking === "object" ? data.tracking : {};
    const pageUrl = String(data.pageUrl || "").trim();
    const honey = String(data._honey || "").trim();

    // Ignore bot submissions quietly
    if (honey) {
      return res.json({ enquiry: { id: "AFF-OK" } });
    }

    const yearNum = parseInt(year, 10);
    if (!year || !/^\d{4}$/.test(year) || yearNum < 1950 || yearNum > new Date().getFullYear() + 2) {
      return res.status(400).send("Please enter a valid 4-digit vehicle year");
    }
    if (!make || make.length < 2) {
      return res.status(400).send("Please enter your vehicle make");
    }
    if (!model) {
      return res.status(400).send("Please enter your vehicle model");
    }
    if (!part || part.length < 2) {
      return res.status(400).send("Please enter the part you need");
    }
    if (!name || name.length < 2) {
      return res.status(400).send("Please enter your full name");
    }
    if (!isValidEmail(email)) {
      return res.status(400).send("Please enter a valid email address");
    }
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return res.status(400).send("Please enter a valid 10-digit phone number");
    }

    const refId = generateRefId();

    await sendMail({
      refId,
      leadType: "Auto Part Quote (Meta Ads Site)",
      name,
      email,
      phone,
      year,
      make,
      model,
      part,
      service: "N/A",
      notes,
      tracking,
      pageUrl,
    });

    return res.status(200).json({
      enquiry: { id: refId, year, make, model, part, name, email, phone, notes },
    });
  } catch (error) {
    console.error("Quote enquiry email failed:", error.message);
    return res.status(500).send(error.message || "Failed to send enquiry email");
  }
};

export const createServiceEnquiry = async (req, res) => {
  try {
    const data = req.body?.enquiry || req.body || {};
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const service = String(data.service || "").trim();
    const notes = String(data.message || data.comment || "").trim();
    const tracking = data.tracking && typeof data.tracking === "object" ? data.tracking : {};
    const pageUrl = String(data.pageUrl || "").trim();
    const honey = String(data._honey || "").trim();

    if (honey) {
      return res.json({ enquiry: { id: "AFF-OK" } });
    }

    if (!name || name.length < 2) {
      return res.status(400).send("Please enter your full name");
    }
    if (!isValidEmail(email)) {
      return res.status(400).send("Please enter a valid email address");
    }
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return res.status(400).send("Please enter a valid 10-digit phone number");
    }
    if (!service) {
      return res.status(400).send("Please enter the service or topic you need");
    }

    const refId = generateRefId();

    await sendMail({
      refId,
      leadType: "Contact / Support Message",
      name,
      email,
      phone,
      year: "N/A",
      make: "N/A",
      model: "N/A",
      part: "N/A",
      service,
      notes,
      tracking,
      pageUrl,
    });

    return res.status(200).json({
      enquiry: { id: refId, service, name },
    });
  } catch (error) {
    console.error("Contact enquiry email failed:", error.message);
    return res.status(500).send(error.message || "Failed to send contact email");
  }
};
