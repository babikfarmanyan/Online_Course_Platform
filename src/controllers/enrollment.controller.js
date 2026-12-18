

const asyncHandler = require('../utils/asyncHandler');
const enrollmentService = require('../services/enrollment.service');

const enrollStudent = asyncHandler(async (req, res) => {
    const result = await enrollmentService.enrollStudent(req.user.id, req.body.courseId);
    return res.status(201).json({
        success: true,
        data: result,
    });
});

const getMyEnrollments = asyncHandler(async (req, res) => {
    const result = await enrollmentService.getMyEnrollments(req.user.id);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const updateProgress = asyncHandler(async (req, res) => {
    const result = await enrollmentService.updateProgress(req.params.id, req.user.id, req.body.progress);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const cancelEnrollment = asyncHandler(async (req, res) => {
    const result = await enrollmentService.cancelEnrollment(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const getAllEnrollments = asyncHandler(async (req, res) => {
    const result = await enrollmentService.getAllEnrollments(req.query);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

module.exports = {
    enrollStudent,
    getMyEnrollments,
    updateProgress,
    cancelEnrollment,
    getAllEnrollments
};
