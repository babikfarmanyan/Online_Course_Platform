
const asyncHandler = require('../utils/asyncHandler');
const lessonService = require('../services/lesson.service');

const createLesson = asyncHandler(async (req, res) => {
    const result = await lessonService.createLesson(req.params.courseId, req.body, req.user);
    return res.status(201).json({
        success: true,
        data: result,
    });
});

const getCourseLessons = asyncHandler(async (req, res) => {
    const result = await lessonService.getCourseLessons(req.params.courseId, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const getLessonById = asyncHandler(async (req, res) => {
    const result = await lessonService.getLessonById(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const updateLesson = asyncHandler(async (req, res) => {
    const result = await lessonService.updateLesson(req.params.id, req.body, req.user);
    return res.status(200).json({
        success: true,
        data: result,
    });
});

const deleteLesson = asyncHandler(async (req, res) => {
    const result = await lessonService.deleteLesson(req.params.id, req.user);
    return res.status(200).json({
        success: true,
        data: {
            message: 'Lesson deleted successfully.'
        }
    });
});

module.exports = {createLesson, getCourseLessons, getLessonById, updateLesson, deleteLesson};