const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  message: { type: String, default: "SOS" },

  location: {
    type: { type: String, enum: ["Point"], default: "Point" },
    coordinates: { type: [Number], default: [0, 0] },
  },

  contacts: [
    {
      name: String,
      phone: String,
      email: String,
    }
  ],

  smsResults: { type: Array, default: [] },

  emailResults: { type: Array, default: [] },

  createdAt: { 
    type: Date, 
    default: Date.now,
    index: true      // <-- Correctly inside this field
  }
});

// Geo index
alertSchema.index({ location: "2dsphere" });

const Alert = mongoose.models.Alert || mongoose.model("Alert", alertSchema);

module.exports = Alert;
