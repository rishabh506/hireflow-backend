const Application = require("../models/Application");
const Job = require("../models/job");

exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job || job.status !== "Open") {
      return res.status(404).json({
        message: "Job not available"
      });
    }

    const application = await Application.create({
      job: job._id,
      candidate: req.user.id
    });

    res.status(201).json({
      message: "Application submitted",
      application
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Already applied for this job"
      });
    }

    res.status(400).json({
      message: error.message
    });
  }
};
exports.myApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id
    }).populate("job");

    res.json({
      count: applications.length,
      applications
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

