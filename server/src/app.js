import express from 'express';
import authRoutes from './routes/auth.routes.js';
const app = express();

app.use(express.json());
app.use('/api/auth', authRoutes);


app.get("/", (req, res) => {
    res.send("Welcome to AuthLab API!")
})

app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
});

export default app;