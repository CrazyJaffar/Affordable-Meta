import mongoose from "mongoose";

const modelSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: function () {
        return this._id.toString();
      },
    },
    make: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

modelSchema.index({ make: 1, model: 1 }, { unique: true });

const Model = mongoose.model("Model", modelSchema);
export default Model;
