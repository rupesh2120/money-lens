import express from 'express';
import healthRouter from './routes/health';

const app = express();

app.use('/api/v1', healthRouter);

export default app;