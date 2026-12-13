import express from 'express';
import session from 'express-session';
import authRoutes from './routes/auth.routes.js';
import { redisStore } from './config/redis.js';
import cors from 'cors';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));

app.use(express.json());

app.use(session({
    store: redisStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 24
    }
}));
app.use('/api/auth', authRoutes);


app.get("/", (req, res) => {
    res.send("Welcome to AuthLab API!")
})

app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});

export default app;