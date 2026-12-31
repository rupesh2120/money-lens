// import mongoose from 'mongoose';

// export async function connectDatabase() {
//   const uri = process.env.MONGODB_URI;

//   if (!uri) {
//     throw new Error('MONGODB_URI is missing');
//   }

//   await mongoose.connect(uri);
//   console.log('MongoDB connected');
// }

import mongoose from 'mongoose';
import {getEnvironment} from './environment';

export async function connectDatabase() {
  const {appEnv, mongoUri} = getEnvironment();

  await mongoose.connect(mongoUri);
  console.log(`MongoDB connected for ${appEnv}`);
}