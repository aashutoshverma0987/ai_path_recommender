const Career = require("../models/Career");
const Course = require("../models/Course");
const User = require("../models/User");

const engine = require("../utils/recommendationEngine");

exports.recommendCareer = async (req, res) => {

  const user = await User.findById(req.user.id);
  const careers = await Career.find();

  const result = engine(
    user.skills,
    user.interests,
    careers
  );

  res.json(result);
};

exports.getRoadmap = async (req, res) => {

  const career = await Career.findOne({
    careerName: req.params.career
  });

  res.json(career.roadmap);
};

exports.getCourses = async (req, res) => {

  const courses = await Course.find({
    career: req.params.career
  });

  res.json(courses);
};