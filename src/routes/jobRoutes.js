
const express = require("express");
const router = express.Router();

const {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    countJobs
} = require("../controllers/jobController");

const auth = require("../middleware/auth");

// Get all jobs and create a job
router.route("/")
    .get(getJobs)
  router.post("/", auth, createJob);
router.patch("/:id", auth, updateJob);
router.delete("/:id", auth, deleteJob);

// Count total jobs
router.get("/count", countJobs);

// Get, update and delete job by ID
router.route("/:id")
    .get(getJobById)
    .put(auth, updateJob)
    .delete(auth, deleteJob);

module.exports = router;
