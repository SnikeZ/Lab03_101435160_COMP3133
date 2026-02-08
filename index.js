import express from 'express';
import mongoose from 'mongoose';
import Restaurant from './models/restaurant.js';

const app = express();
const PORT = 3000;
const MONGO_URI = 'mongodb://localhost:27017/lab3_restaurants';

app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/restaurants', async (req, res) => {
  try {
    const { sortBy } = req.query;

    if (sortBy) {
      const sortOrder = sortBy.toUpperCase() === 'ASC' ? 1 : -1;
      const restaurants = await Restaurant
        .find({})
        .select('cuisine name city restaurant_id')
        .sort({ restaurant_id: sortOrder });
      return res.json(restaurants);
    }

    const restaurants = await Restaurant.find({});
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/restaurants/cuisine/:cuisine', async (req, res) => {
  try {
    const { cuisine } = req.params;
    const restaurants = await Restaurant.find({
      cuisine: new RegExp(`^${cuisine}$`, 'i')
    });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/restaurants/Delicatessen', async (req, res) => {
  try {
    const restaurants = await Restaurant
      .find({
        cuisine: 'Delicatessen',
        city: { $ne: 'Brooklyn' }
      })
      .select('cuisine name city -_id')
      .sort({ name: 1 });

    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
