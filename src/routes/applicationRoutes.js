
const express = require("express");
const router = express.Router();

const {
  applyJob,
  myApplications,
  getJobApplicants,
  updateApplicationStatus
} = require("../controllers/applicationController");

const { protect: auth } = require("../middleware/auth");

// Candidate routes
router.post("/apply/:id", auth, applyJob);

router.get("/my", auth, myApplications);

// Recruiter routes
router.get("/job/:id", auth, getJobApplicants);

router.patch(
  "/:id/status",
  auth,
  updateApplicationStatus
);

module.exports = router;
