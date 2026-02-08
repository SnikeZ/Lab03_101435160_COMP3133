import mongoose from 'mongoose';

const addressSchema = new mongoose.Schema({
  building: {
    type: String,
    required: true
  },
  street: {
    type: String,
    required: true
  },
  zipcode: {
    type: String,
    required: true
  }
}, { _id: false });

const restaurantSchema = new mongoose.Schema({
  address: {
    type: addressSchema,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  cuisine: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  restaurant_id: {
    type: String,
    required: true,
    unique: true
  }
}, {
  timestamps: true
});

const Restaurant = mongoose.model('Restaurant', restaurantSchema);

export default Restaurant;
