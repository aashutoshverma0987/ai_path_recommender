const mongoose = require("mongoose");

const CareerSchema = new mongoose.Schema({
  careerName: String,
  requiredSkills: [String],
  interests: [String],
  roadmap: [String]
});

module.exports = mongoose.model("Career", CareerSchema);