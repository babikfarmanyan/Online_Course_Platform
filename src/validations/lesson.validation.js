const Joi = require('joi');

const createLessonSchema = Joi.object({
    title: Joi.string().trim().required(),
    content: Joi.string().trim().required(),
    videoUrl: Joi.string().uri().allow('', null),
    duration: Joi.number().integer().min(1).required(),
    order: Joi.number().integer().min(1)
});

const updateLessonSchema = Joi.object({
    title: Joi.string().trim(),
    content: Joi.string().trim(),
    videoUrl: Joi.string().uri().allow('', null),
    duration: Joi.number().integer().min(1),
    order: Joi.number().integer().min(1)
}).min(1);

module.exports = { createLessonSchema, updateLessonSchema };