
const courseService = require('../services/course.service');
const asyncHandler = require('../utils/asyncHandler');

const createCourse = asyncHandler(async (req, res) => {
    const result = await courseService.createCourse(req.body, req.user.id);
    return res.status(201).json({
        success: true,
        data: result,
    });
});

const getAllCourses = asyncHandler(async (req, res) => {
    const result = await courseService.getAllCourses(req.query);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

const getCourseById = asyncHandler(async (req, res) => {
    const result = await courseService.getCourseById(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

const getMyCourses = asyncHandler(async (req, res) => {
    const result = await courseService.getMyCourses(req.user.id);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

const updateCourse = asyncHandler(async (req, res) => {
    const result = await courseService.updateCourse(req.params.id, req.body, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

const deleteCourse = asyncHandler(async (req, res) => {
    const result = await courseService.deleteCourse(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: {
            message: "Course deleted successfully"
        },
    })
});

const getCourseStudents = asyncHandler(async (req, res) => {
    const result = await courseService.getCourseStudents(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    })
});

module.exports = {
    createCourse,
    getAllCourses,
    getCourseById,
    getCourseStudents,
    updateCourse,
    deleteCourse,
    getMyCourses,
}