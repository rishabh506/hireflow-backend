
const Application = require("../models/Application");
const Job = require("../models/job");

// Candidate applies for a job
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

    return res.status(201).json({
      message: "Application submitted",
      application
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Already applied for this job"
      });
    }

    return res.status(400).json({
      message: error.message
    });
  }
};

// Candidate views their applications
exports.myApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      candidate: req.user.id
    })
      .populate("job")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: applications.length,
      applications
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};

// Recruiter views applicants for their job
exports.getJobApplicants = async (req, res) => {
  try {
    const job = await Job.findOne({
      _id: req.params.id,
      postedBy: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    const applications = await Application.find({
      job: job._id
    })
      .populate("candidate", "name email")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      job: job.title,
      count: applications.length,
      applications
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};

// Recruiter updates application status
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Applied",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid application status"
      });
    }

    const application = await Application.findById(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    const job = await Job.findOne({
      _id: application.job,
      postedBy: req.user.id
    });

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    application.status = status;
    await application.save();

    return res.status(200).json({
      message: "Application status updated",
      application
    });

  } catch (error) {
    return res.status(400).json({
      message: error.message
    });
  }
};
