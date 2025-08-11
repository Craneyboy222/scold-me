import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

// Security
app.use(helmet());
app.use(cors());

// Body parser
app.use(bodyParser.json());

// Routes
app.get('/api', (req, res) => {
  res.send('API is working');
});

export default app;