import express from 'express';
import router from './routes/index.route.js';
import sequelize from './db/index.js';
import { config } from 'dotenv';
config();

const app = express();
const PORT = Number(process.env.API_PORT || 2000);

export class Application {
    static async connectDB() {
        try {
            await sequelize.authenticate();
            console.log('Database connected');

        } catch (error) {
            console.error('Error on connecting to the database:', error);
            process.exit(1);
        }
    }

    static async startApp() {
        await this.connectDB();

        await sequelize.sync({ alter: true });
        console.log('Tables synced...');

        app.use(express.json());

        app.use('/api', router);

        app.listen(PORT, () => console.log('Server running on port', PORT));
    }
}