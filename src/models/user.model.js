
const { sequelize } = require('../config/database.js');
const { DataTypes } = require('sequelize');
const ROLES = require('../constants/roles.js');


const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fullName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [2, 100]
        }
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM(ROLES.ADMIN, ROLES.INSTRUCTOR, ROLES.STUDENT),
        defaultValue: ROLES.STUDENT
    },
},
    {
        timestamps: true,
        defaultScope: {
            attributes: { exclude: ['password'] },
        },
        scopes: {
            withPassword: {
                attributes: {}
            },
        },
    },
);

module.exports = User;