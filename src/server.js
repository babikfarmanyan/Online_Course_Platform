

const app = require('./app.js');
const  {sequelize, ensureDatabaseExists} = require('./config/database.js');
const {connectRedis} = require('./config/redis.js');
require('./models');

const { PORT } = require('./config/env.js');

const isProduction = process.env.NODE_ENV === 'production';


async function connectToMainDB () {
    await ensureDatabaseExists();
    await sequelize.authenticate();
}


async function start() {
    try {
        await Promise.all([
            connectToMainDB(),
            connectRedis()
        ]);

        if (!isProduction) {
            await sequelize.sync({alter:true});
        }

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        })
    }catch(err) {
        console.log('Server cannot start', err.message);
        process.exit(1);
    }
}
start();