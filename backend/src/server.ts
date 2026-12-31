import app from './app';
import {connectDatabase} from './config/database';

async function start() {
  try {
    await connectDatabase();

    app.listen(3000, '127.0.0.1', () => {
      console.log('MoneyLens backend is running on port 3000');
    });
  } catch {
    console.error('Backend could not start. Check the database configuration.');
    process.exitCode = 1;
  }
}

start();