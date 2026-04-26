import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import apiRouter from './routes/api.js';
import { connectDb } from './config/db.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));
app.use('/api', apiRouter);

app.get('/health', (_, res) => {
  res.json({ ok: true });
});

app.use((err, _, res, __) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

connectDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect DB', error.message);
    process.exit(1);
  });
