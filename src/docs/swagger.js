const path = require('node:path');
const YAML = require('yamljs');
const { PORT } = require('../config/env');

const componentsDoc = YAML.load(path.join(__dirname, 'components.yaml'));
const authDoc = YAML.load(path.join(__dirname, 'auth.yaml'));
const usersDoc = YAML.load(path.join(__dirname, 'users.yaml'));
const coursesDoc = YAML.load(path.join(__dirname, 'courses.yaml'));
const lessonsDoc = YAML.load(path.join(__dirname, 'lessons.yaml'));
const enrollmentsDoc = YAML.load(path.join(__dirname, 'enrollments.yaml'));

const swaggerSpec = {
    openapi: '3.0.0',
    info: {
        title: 'Online Course Platform REST API',
        version: '1.0.0',
        description: 'RESTful API documentation for Online Course Platform with JWT & Redis Refresh Token rotation',
    },
    servers: [
        {
            url: `http://localhost:${PORT}/api`,
            description: 'Development server',
        },
    ],
    tags: [
        { name: 'Auth', description: 'Authentication and token management' },
        { name: 'Users', description: 'Admin user management' },
        { name: 'Courses', description: 'Course management and browsing' },
        { name: 'Lessons', description: 'Lesson operations' },
        { name: 'Enrollments', description: 'Student course enrollments and progress tracking' },
    ],
    components: componentsDoc.components,
    paths: {
        ...authDoc.paths,
        ...usersDoc.paths,
        ...coursesDoc.paths,
        ...lessonsDoc.paths,
        ...enrollmentsDoc.paths,
    },
};

module.exports = swaggerSpec;