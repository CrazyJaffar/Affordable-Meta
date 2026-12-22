import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: function () {
        return this._id;
      },
    },
    year: { type: String },
    make: { type: String },
    model: { type: String },
    part: { type: String },
    service: { type: String },
    name: { type: String },
    email: { type: String },
    phone: { type: String },
    comment: { type: String },
    closed: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { timestamps: true }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);
export default Enquiry;
