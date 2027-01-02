import express from 'express';
import healthRouter from './routes/health';
import {createSessionRouter} from './routes/session';
import {verifyFirebaseIdentity} from './services/firebaseIdentity';
import {createProfileRouter} from './routes/profile';
import {findOrCreateUserProfile} from './services/userProfile';

import {createAssetsRouter} from './routes/assets';
import {listUserAssets} from './services/assetList';

const app = express();

app.use('/api/v1', healthRouter);
app.use('/api/v1', createSessionRouter(verifyFirebaseIdentity));
app.use(
  '/api/v1',
  createProfileRouter(verifyFirebaseIdentity, findOrCreateUserProfile),
);
app.use(
  '/api/v1',
  createAssetsRouter(
    verifyFirebaseIdentity,
    findOrCreateUserProfile,
    listUserAssets,
  ),
);

export default app;