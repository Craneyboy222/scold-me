import express from 'express';
import dotenv from 'dotenv';
import { createServer } from 'http';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Enterprise Application Server Running');
});

const server = createServer(app);

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});