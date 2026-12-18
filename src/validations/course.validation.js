const Joi = require('joi');

const createCourseSchema = Joi.object({
    title: Joi.string().trim().min(3).max(150).required(),
    description: Joi.string().trim().required(),
    category: Joi.string().trim().required(),
    level: Joi.string().valid('beginner', 'intermediate', 'advanced').default('beginner'),
    price: Joi.number().precision(2).min(0).required(),
    isPublished: Joi.boolean().default(false)
});

const updateCourseSchema = Joi.object({
    title: Joi.string().trim().min(3).max(150),
    description: Joi.string().trim(),
    category: Joi.string().trim(),
    level: Joi.string().valid('beginner', 'intermediate', 'advanced'),
    price: Joi.number().precision(2).min(0),
    isPublished: Joi.boolean()
}).min(1);

module.exports = { createCourseSchema, updateCourseSchema };