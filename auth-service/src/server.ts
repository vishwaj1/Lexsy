import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import secretRoutes from './routes/secret';

dotenv.config();
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000' || 'http://localhost:4000',
    methods: ['GET','POST','PUT','DELETE'],
    allowedHeaders: ['Content-Type','Authorization'],
  })
);
app.use(express.json());
app.use('/auth', authRoutes);     // you can still expose some helper routes if needed
app.use('/api', secretRoutes);    // all JWT-protected endpoints here


const PORT = process.env.PORT ;
console.log('About to listen…');
app.listen(PORT, () => {
  console.log(`Auth service listening on ${PORT}`);
  console.log('Server is now up and running—infinite event loop starts here.');
});
