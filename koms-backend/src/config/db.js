import mongoose from 'mongoose';
import config from './env.js';
import logger from '../utils/logger.js';

mongoose.connection.on('connected', () => logger.info('Mongoose connection established'));
mongoose.connection.on('error', (err) => logger.error('Mongoose connection error', { error: err.message }));
mongoose.connection.on('disconnected', () => logger.warn('Mongoose disconnected'));

async function connectDB() {
  try {
    await mongoose.connect(config.mongoUri);
    logger.info('MongoDB connected successfully');
  } catch (err) {
    logger.error('MongoDB connection failed', { error: err.message });
    process.exit(1);
  }
}

export default connectDB; 
