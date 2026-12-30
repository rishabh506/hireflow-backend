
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

const { protect: auth } = require("../middleware/auth");

// Count total jobs
router.get("/count", countJobs);

// Get all jobs and create a job
router.route("/")
    .get(getJobs)
    .post(auth, createJob);

// Get, update and delete job by ID
router.route("/:id")
    .get(getJobById)
    .put(auth, updateJob)
    .patch(auth, updateJob)
    .delete(auth, deleteJob);

module.exports = router;
