const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// static site (public/)
app.use('/', express.static(path.join(__dirname, 'public')));

// API routes
app.use('/api/budget', require('./routes/budget'));

// health routes (for quick checks)
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/hello', (_req, res) => res.send('Hello World!'));

// connect DB then listen
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/personalBudgetDB')
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(port, () => console.log(`Server at http://localhost:${port}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
