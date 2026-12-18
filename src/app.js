
const express = require('express');
const globalErrorHandler = require('./middlewares/errorHandler');
const AppError = require("./utils/AppError");
const globalRouter = require('./routes/index.js');
const cookieParser = require('cookie-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api', globalRouter);

app.all('/*path', (req, res, next) => {
    const err = new AppError('Not Found, can not find the path', 404);
    next(err);
})
app.use(globalErrorHandler);

module.exports = app;