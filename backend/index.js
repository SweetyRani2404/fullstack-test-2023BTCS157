import express from 'express';
import dbConnect from './config/dbConfig.js';
import dotenv from 'dotenv';
import cors from 'cors';
import { sendContactEmail } from './services/emailServices.js';

// Import contact routes
import contactRoutes from './routes/contactRoutes.js';


dotenv.config();
const app = express()

app.use(cors({
  origin: '*'
}));
// To parse JSON via request body
app.use(express.json());

// API routes
app.use('/api/contact', contactRoutes);

// Direct email endpoint for contact form
app.post('/api/send-email', sendContactEmail);
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// Database connection
dbConnect()

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT || 4000}`)
})
