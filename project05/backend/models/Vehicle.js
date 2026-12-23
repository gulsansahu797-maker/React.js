
import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    category: {
      type: String,
      enum: ["car", "tractor"],
      required: true
    },

    description: String,

    image: String,

    pricePerDay: {
      type: Number,
      required: true,
      min: 0
    },

    available: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Vehicle = mongoose.model("Vehicle", vehicleSchema);

export default Vehicle;
