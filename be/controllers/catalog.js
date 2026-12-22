import mongoose from "mongoose";
import Year from "../models/year.js";
import Make from "../models/make.js";
import Model from "../models/model.js";
import Part from "../models/part.js";
import Service from "../models/service.js";

const ensureDb = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res
      .status(503)
      .send("Database not connected. Set MONGO_URL in your .env file to load vehicle dropdowns.");
    return false;
  }
  return true;
};

export const getYears = async (req, res) => {
  if (!ensureDb(res)) return;
  try {
    const years = await Year.find().sort({ year: 1 });
    return res.json(years);
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get years");
  }
};

export const getMakes = async (req, res) => {
  if (!ensureDb(res)) return;
  try {
    const makes = await Make.find({}).sort({ make: 1 });
    return res.json(makes);
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get makes");
  }
};

export const getMakeModels = async (req, res) => {
  if (!ensureDb(res)) return;
  try {
    const { make } = req.params;
    if (!make) return res.status(400).send("Make is required");
    const models = await Model.find({ make }).sort({ model: 1 });
    return res.json(models);
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get models");
  }
};

export const getParts = async (req, res) => {
  if (!ensureDb(res)) return;
  try {
    const parts = await Part.find().sort({ part: 1 });
    return res.json(parts);
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get parts");
  }
};

export const getServices = async (req, res) => {
  if (!ensureDb(res)) return;
  try {
    const services = await Service.find().sort({ service: 1 });
    return res.json(services);
  } catch (error) {
    return res.status(400).send(error.message || "Failed to get services");
  }
};
