import dotenv from 'dotenv';
import express from 'express';
import clothesRouter from './api/clothes';
import './db';
import cors from 'cors';
import usersRouter from './api/users';
import authenticate from './authenticate';

dotenv.config();

const app = express();

// Enable CORS for all requests
app.use(cors());

const port = process.env.PORT;

app.use(express.static('public'));

app.use(express.json());

app.use('/api/clothes', authenticate, clothesRouter);
//Users router
app.use('/api/users', usersRouter);

// Error handler: must have 4 arguments, and must come after the routes
app.use((err, req, res, next) => { // eslint-disable-line
  if (err.name === 'ValidationError') {
    const msg = Object.values(err.errors).map(e => e.message).join(', ');
    return res.status(400).json({ code: 400, msg });
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ code: 400, msg: 'Invalid id' });
  }
  if (err.message && err.message.startsWith('Verification Failed')) {
    return res.status(401).json({ code: 401, msg: err.message });
  }
  console.error(err);
  res.status(500).json({ code: 500, msg: 'Internal server error' });
});



app.listen(port, () => {
  console.info(`Server running at ${port}`);
});
