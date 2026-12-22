import mongoose from "mongoose";

const yearSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      default: function () {
        return this._id;
      },
    },
    year: {
      type: String,
      required: true,
      unique: true,
      validate: {
        validator: function (v) {
          return /^\d{4}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid 4-digit year!`,
      },
    },
  },
  { timestamps: true }
);

const Year = mongoose.model("Year", yearSchema);
export default Year;
