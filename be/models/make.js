import mongoose from "mongoose";

const makeSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: function () {
        return this._id;
      },
    },
    make: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

const Make = mongoose.model("Make", makeSchema);
export default Make;
