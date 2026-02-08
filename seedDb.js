import mongoose from 'mongoose';
import Restaurant from './models/restaurant.js';

const MONGO_URI = 'mongodb://localhost:27017/lab3_restaurants';

const restaurants = [
  {
    "address": {
      "building": "1008",
      "street": "Morris Park Ave",
      "zipcode": "10462"
    },
    "city": "Bronx",
    "cuisine": "Bakery",
    "name": "Morris Park Bake Shop",
    "restaurant_id": "30075445"
  },
  {
    "address": {
      "building": "N/A",
      "street": "Thai Son Street",
      "zipcode": "00000"
    },
    "city": "Manhattan",
    "cuisine": "Vietnamese",
    "name": "Pho Me Long Time",
    "restaurant_id": "30075455"
  },
  {
    "address": {
      "building": "253",
      "street": "East 167 Street",
      "zipcode": "00000"
    },
    "city": "Bronx",
    "cuisine": "Chicken",
    "name": "Mom's Fried Chicken",
    "restaurant_id": "40382900"
  },
  {
    "address": {
      "building": "120",
      "street": "East 56 Street",
      "zipcode": "19800"
    },
    "city": "Mahattan",
    "cuisine": "Italian",
    "name": "Montebello Restaurant",
    "restaurant_id": "40397082"
  },
  {
    "address": {
      "building": "195",
      "street": "Soprano Street",
      "zipcode": "17500"
    },
    "city": "Staten Island",
    "cuisine": "Hamburgers",
    "name": "Joeys Burgers",
    "restaurant_id": "40397555"
  },
  {
    "address": {
      "building": "200",
      "street": "Queens Boulevard",
      "zipcode": "19700"
    },
    "city": "Queens",
    "cuisine": "American",
    "name": "Brunos on the Boulevard",
    "restaurant_id": "40397678"
  },
  {
    "address": {
      "building": "555",
      "street": "Sushi Street",
      "zipcode": "17700"
    },
    "city": "Brooklyn",
    "cuisine": "Japanese",
    "name": "Iron Chef House",
    "restaurant_id": "40397699"
  },
  {
    "address": {
      "building": "555",
      "street": "Fontana Street",
      "zipcode": "00000"
    },
    "city": "Brooklyn",
    "cuisine": "Japanese",
    "name": "Wasabi Sushi",
    "restaurant_id": "40398000"
  },
  {
    "address": {
      "building": "900",
      "street": "Goodfellas Street",
      "zipcode": "17788"
    },
    "city": "Brooklyn",
    "cuisine": "Delicatessen",
    "name": "Sal's Deli",
    "restaurant_id": "40898000"
  },
  {
    "address": {
      "building": "909",
      "street": "44 Gangster Way",
      "zipcode": "17988"
    },
    "city": "Queens",
    "cuisine": "Delicatessen",
    "name": "Big Tony's Sandwich Buffet",
    "restaurant_id": "40898554"
  },
  {
    "address": {
      "building": "1201",
      "street": "121 Canolli Way",
      "zipcode": "17989"
    },
    "city": "Queens",
    "cuisine": "Delicatessen",
    "name": "The Godfather Panini Express",
    "restaurant_id": "40898555"
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);

    await Restaurant.deleteMany({});

    const result = await Restaurant.insertMany(restaurants);

    result.forEach((restaurant, index) => {
      console.log(`${index + 1}. ${restaurant.name} - ${restaurant.cuisine} (${restaurant.city})`);
    });

  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.connection.close();
  }
}

seedDatabase();
