const Job = require("../models/job");

exports.createJob = async (req, res, next) => {
    try {
        const job = await Job.create(req.body);

        res.status(201).json({
            success: true,
            data: job
        });

    } catch (error) {
        next(error);
    }
};

exports.getJobs = async (req, res, next) => {
    try {
        // Step 1: Get query parameters
        const { location, minSalary } = req.query;

        // Step 2: Create an empty filter
        const filter = {};

        // Step 3: Filter by location
        if (location) {
            filter.location = location;
        }

        // Step 4: Filter by minimum salary
        if (minSalary !== undefined) {

            const salary = Number(minSalary);

            if (!Number.isFinite(salary) || salary < 0) {
                return res.status(400).json({
                    success: false,
                    message: "minSalary must be a valid non-negative number"
                });
            }

            filter.salary = {
                $gte: salary
            };
        }

        // Step 5: Find matching jobs
        const jobs = await Job.find(filter);

        // Step 6: Send response
        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });

    } catch (error) {
        next(error);
    }
};

exports.getJobById = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {
        next(error);
    }
};
exports.updateJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json(job);

    } catch (error) {
        next(error);
    }
};
exports.deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findByIdAndDelete(
            req.params.id
        );

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.status(200).json({
            message: "Job deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

exports.countJobs = async (req, res, next) => {
    try {
        const totalJobs = await Job.countDocuments();

        res.status(200).json({
            success: true,
            totalJobs: totalJobs
        });

    } catch (error) {
        next(error);
    }
};
