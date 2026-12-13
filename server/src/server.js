import app from "./app.js";
import { connectRedis } from './config/redis.js';

const startServer = async () => {
    try {
        await connectRedis();

        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`)
        })
    } catch (error) {
        console.error('Failed to start server:', error);
    }
}
startServer();
