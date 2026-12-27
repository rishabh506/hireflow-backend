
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

// Get all jobs and create a job
router.route("/")
    .get(getJobs)
    .post(createJob);

// Count total jobs (must be before /:id)
router.get("/count", countJobs);

// Get, update and delete a job by ID
router.route("/:id")
    .get(getJobById)
    .patch(updateJob)
    .delete(deleteJob);

module.exports = router;
