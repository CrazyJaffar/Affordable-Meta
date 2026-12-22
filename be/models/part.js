import mongoose from "mongoose";

const partSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: function () {
        return this._id;
      },
    },
    part: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

const Part = mongoose.model("Part", partSchema);
export default Part;
