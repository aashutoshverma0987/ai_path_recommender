const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  courseName: String,
  career: String,
  level: String
});

module.exports = mongoose.model("Course", CourseSchema);