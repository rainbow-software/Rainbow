const path = require('node:path');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Quote = require('./models/Quote');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const allowedServices = new Set([
  '',
  'Software solutions',
  'Hardware solutions',
  'Support and maintenance',
]);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(express.json({ limit: '10kb' }));

app.get('/api/health', async (req, res) => {
  const db = mongoose.connection.db;
  if (mongoose.connection.readyState !== 1 || !db) {
    return res.status(503).json({ status: 'error', database: 'disconnected' });
  }

  try {
    await db.admin().ping();
    return res.json({ status: 'ok', database: 'connected' });
  } catch (error) {
    console.error(`MongoDB health check failed (${error.name}).`);
    return res.status(503).json({ status: 'error', database: 'unavailable' });
  }
});

app.post('/api/quotes', async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Please submit a valid enquiry.' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (body.service !== undefined && body.service !== null && typeof body.service !== 'string') {
    return res.status(400).json({ error: 'Please select a valid service.' });
  }
  const service = typeof body.service === 'string' ? body.service.trim() : '';

  if (!name || name.length > 100 || !email || email.length > 254 || !message || message.length > 5000) {
    return res.status(400).json({ error: 'Please complete the form with valid details.' });
  }
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!allowedServices.has(service)) {
    return res.status(400).json({ error: 'Please select a valid service.' });
  }
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'The enquiry service is temporarily unavailable.' });
  }

  try {
    await Quote.create({ name, email, service, message });
    return res.status(201).json({ message: 'Your enquiry has been received.' });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({ error: 'Please complete the form with valid details.' });
    }

    console.error(`Quote request could not be saved (${error.name}).`);
    return res.status(500).json({ error: 'Unable to save your enquiry. Please try again.' });
  }
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status === 400 ? 400 : 500;
  console.error(`Request failed (${error.name}).`);
  return res.status(status).json({
    error: status === 400 ? 'Invalid request body.' : 'An unexpected server error occurred.',
  });
});

async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is required.');
  }

  await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 10000 });
  const port = process.env.PORT || 5000;
  return app.listen(port, () => {
    console.log(`Server listening on port ${port}; MongoDB connected.`);
  });
}

function start() {
  startServer().catch((error) => {
    console.error(`Server startup failed (${error.name}). Check MongoDB configuration and network access.`);
    process.exitCode = 1;
  });
}

if (require.main === module) {
  start();
}

module.exports = { app, start };
