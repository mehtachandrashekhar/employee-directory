const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/employee';
  const configuredTimeout = Number(process.env.MONGO_SERVER_SELECTION_TIMEOUT_MS);
  const timeout = Number.isFinite(configuredTimeout) && configuredTimeout > 0 ? configuredTimeout : 10000;
  await mongoose.connect(uri, { serverSelectionTimeoutMS: timeout });
  mongoose.connection.on('disconnected', () => console.warn('Database connection lost; waiting for MongoDB to reconnect.'));
  mongoose.connection.on('reconnected', () => console.log('Database connection restored.'));
  console.log('Database connected successfully');
};
