const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const employeeRoutes = require('./routes/employeeRoutes');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/employees', employeeRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
if (require.main === module) {
  connectDB().then(() => {
    const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    const shutdown = () => server.close(async () => {
      await require('mongoose').disconnect();
      process.exit(0);
    });
    process.once('SIGINT', shutdown);
    process.once('SIGTERM', shutdown);
  })
    .catch((error) => { console.error('Unable to connect to MongoDB:', error.message); process.exit(1); });
}
module.exports = app;
