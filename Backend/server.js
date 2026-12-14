//importing step
const express = require('express');
const mongoose = require('mongoose');//used for connecting node->MongoDB
const cors = require('cors');//Allows cross origin request
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.get('/__test', (req, res) => {
  res.json({ ok: true });
});

app.get('/health', (req, res) => {
  res.send('Backend is alive');
});


// Middleware
app.use(cors({
  origin: '*', // later restrict to frontend URL
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mongoUri = process.env.MONGO_URI;
if (mongoUri) {
  mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB connected'))
    .catch(error => {
      console.error('MongoDB connection failed (%s). Check MONGO_URI and database access.', error.name);
    });
} else {
  console.error('MongoDB connection skipped because MONGO_URI is not set.');
}

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'The database is temporarily unavailable.' });
  }

  next();
}

// Routes
app.get('/api', (req, res) => {
  res.json({
    service: 'ShopHub API',
    health: '/health',
    products: '/api/products'
  });
});

app.use('/api/auth', requireDatabase, require('./routes/auth'));
app.use('/api/products', requireDatabase, require('./routes/products'));
app.use('/api/orders', requireDatabase, require('./routes/orders'));
app.use('/api/users', requireDatabase, require('./routes/users'));

app.get('/', (req, res) => {
  res.send('E-commerce API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
