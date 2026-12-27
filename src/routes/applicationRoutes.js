const express = require("express");
const router = express.Router();

const {
  applyJob,
  myApplications
} = require("../controllers/applicationController");

const auth = require("../middleware/auth");

router.post("/apply/:id", auth, applyJob);

router.get("/my", auth, myApplications);

module.exports = router;