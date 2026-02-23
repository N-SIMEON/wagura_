const mongoose = require("mongoose");
const CJTokenSchema = new mongoose.Schema({
    accessToken: { type: String, required: true },
    expiresAt: { type: Date, required: true }
  });
  
  module.exports = mongoose.model("CJToken", CJTokenSchema);