import express from 'express';
import healthRouter from './routes/health';
import {createSessionRouter} from './routes/session';
import {verifyFirebaseIdentity} from './services/firebaseIdentity';

const app = express();

app.use('/api/v1', healthRouter);
app.use('/api/v1', createSessionRouter(verifyFirebaseIdentity));

export default app;