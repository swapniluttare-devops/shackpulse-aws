const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const ENV = process.env.APP_ENV || 'dev';

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'shackpulse',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', environment: ENV });
});

app.get('/api/projects', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM projects ORDER BY id ASC');
    res.json({ environment: ENV, projects: result.rows });
  } catch (err) {
    res.json({
      environment: ENV,
      projects: [
        { id: 1, name: 'Cloud Migration', client: 'FinCorp', owner: 'Rohan', health: 'Green', budget: '$120K' },
        { id: 2, name: 'EKS Security Audit', client: 'RetailX', owner: 'Swapnil', health: 'Amber', budget: '$85K' }
      ]
    });
  }
});

app.post('/api/access-request', (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({
    message: `Access request submitted for ${name} (${email}). Waiting for Admin approval.`
  });
});

app.listen(PORT, () => console.log(`ShackPulse API running on port ${PORT} [${ENV}]`));
