const {User, Course, Lesson, Enrollment} = require('./models');
const {sequelize} = require('./config/database');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
    try {
        await sequelize.sync({ force: true });
        console.log('Database synced successfully.');

        const hashedPassword = await bcrypt.hash('password123', 10);

        const users = await User.bulkCreate([
            {
                fullName: 'Admin User',
                email: 'admin@course.com',
                password: hashedPassword,
                role: 'admin'
            },
            {
                fullName: 'Instructor John',
                email: 'john@course.com',
                password: hashedPassword,
                role: 'instructor'
            },
            {
                fullName: 'Student Alex',
                email: 'alex@course.com',
                password: hashedPassword,
                role: 'student'
            }
        ], { returning: true });

        const instructorId = users[1].id;
        const studentId = users[2].id;

        const courses = await Course.bulkCreate([
            {
                title: 'Node.js & Express Deep Dive',
                description: 'Complete guide to building REST APIs with Express and Sequelize',
                category: 'Web Development',
                level: 'beginner',
                price: 49.99,
                isPublished: true,
                instructorId: instructorId
            },
            {
                title: 'PostgreSQL Mastery',
                description: 'Learn SQL, indexing, and performance tuning',
                category: 'Databases',
                level: 'intermediate',
                price: 29.99,
                isPublished: true,
                instructorId: instructorId
            }
        ], { returning: true });

        const courseId = courses[0].id;

        await Lesson.bulkCreate([
            {
                title: 'Environment Setup and Node.js basics',
                content: 'Welcome to Node.js backend architecture setup.',
                videoUrl: 'https://example.com/videos/lesson1',
                duration: 15,
                order: 1,
                courseId: courseId
            },
            {
                title: 'Sequelize Models & Migrations',
                content: 'Understanding ORM concepts, models, and PostgreSQL indexing.',
                videoUrl: 'https://example.com/videos/lesson2',
                duration: 25,
                order: 2,
                courseId: courseId
            }
        ]);

        await Enrollment.create({
            userId: studentId,
            courseId: courseId,
            status: 'active'
        });

        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDatabase();