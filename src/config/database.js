
const { Client } = require('pg');
const { Sequelize }  = require('sequelize');
const {db} = require('./env.js');

async function ensureDatabaseExists() {
    const client = new Client({
        host: db.host,
        port: db.port,
        user: db.user,
        password: db.password,
        database: db.default_database,
        logging: false,
    });

    try {

        await client.connect();
        const result = await client.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [db.name]);

        if (result.rowCount === 0) {
            await client.query(`CREATE DATABASE "${db.name}"`);
        }

    }catch(err) {
        throw err;
    }finally {
        await client.end();
    }
}

const sequelize = new Sequelize(
    db.name,
    db.user,
    db.password, {
        host: db.host,
        port: db.port,
        dialect: db.dialect,
    });

module.exports = {
    sequelize,
    ensureDatabaseExists
};