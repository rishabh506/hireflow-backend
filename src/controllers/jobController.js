
const Job = require("../models/job");

// 1. Create a new job
exports.createJob = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    if (!userId) {
      return res.status(401).json({
        message: "Please login first"
      });
    }

    const job = await Job.create({
      ...req.body,
      postedBy: userId
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// 2. Get all jobs
exports.getJobs = async (req, res) => {
    try {
        const {
            search,
            location,
            jobType
        } = req.query;

        const page = Math.max(
            parseInt(req.query.page) || 1, 1
        );

        const limit = Math.min(
            Math.max(parseInt(req.query.limit) || 10, 1),
            100
        );

        const skip = (page - 1) * limit;

        const filter = {
            status: "Open"
        };

        if (location) {
            filter.location = location;
        }

        if (jobType) {
            filter.jobType = jobType;
        }

        if (typeof search === "string" && search.trim()) {
            const keyword = search.trim().replace(
                /[.*+?^${}()|[\]\\]/g, "\\$&"
            );

            filter.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { company: { $regex: keyword, $options: "i" } }
            ];
        }

        const total = await Job.countDocuments(filter);

        const jobs = await Job.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        return res.status(200).json({
            success: true,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            jobs
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

// 3. Get job by ID
exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            job
        });

    } catch (error) {
        return res.status(400).json({
            message: "Invalid job ID"
        });
    }
};


// 4. Update job
exports.updateJob = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    const job = await Job.findOneAndUpdate(
      {
        _id: req.params.id,
        postedBy: userId
      },
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or you are not authorized"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// 5. Delete job
exports.deleteJob = async (req, res) => {
  try {
    const userId = req.user?.id || req.user?._id;

    const job = await Job.findOneAndDelete({
      _id: req.params.id,
      postedBy: userId
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found or you are not authorized"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// 6. Count total jobs
exports.countJobs = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();

    res.status(200).json({
      success: true,
      totalJobs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
