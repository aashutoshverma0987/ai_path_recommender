const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  recommendCareer,
  getRoadmap,
  getCourses
} = require("../controllers/careerController");

router.post("/recommend", auth, recommendCareer);
router.get("/roadmap/:career", auth, getRoadmap);
router.get("/courses/:career", auth, getCourses);

module.exports = router;