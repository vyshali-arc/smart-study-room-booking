// This file can be used to seed the database with sample rooms
// Run with: node scripts/seedDatabase.js

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Room = require('../models/Room');

dotenv.config({ path: './.env' });

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing rooms
    await Room.deleteMany({});
    console.log('Cleared existing rooms');

    // Sample rooms
    const rooms = [
      {
        name: 'Silent Study Room A',
        capacity: 4,
        location: 'Building A, Floor 2',
        amenities: {
          hasProjector: false,
          hasWhiteboard: false,
          hasAC: true,
          hasWifi: true,
          hasLaptopCharger: true,
        },
        pricePerHour: 50,
        isActive: true,
      },
      {
        name: 'Group Discussion Room B',
        capacity: 8,
        location: 'Building B, Floor 1',
        amenities: {
          hasProjector: true,
          hasWhiteboard: true,
          hasAC: true,
          hasWifi: true,
          hasLaptopCharger: true,
        },
        pricePerHour: 100,
        isActive: true,
      },
      {
        name: 'Presentation Room C',
        capacity: 15,
        location: 'Building C, Floor 3',
        amenities: {
          hasProjector: true,
          hasWhiteboard: true,
          hasAC: true,
          hasWifi: true,
          hasLaptopCharger: true,
        },
        pricePerHour: 150,
        isActive: true,
      },
      {
        name: 'Quiet Corner D',
        capacity: 2,
        location: 'Library, Ground Floor',
        amenities: {
          hasProjector: false,
          hasWhiteboard: false,
          hasAC: true,
          hasWifi: true,
          hasLaptopCharger: false,
        },
        pricePerHour: 30,
        isActive: true,
      },
      {
        name: 'Collaborative Space E',
        capacity: 10,
        location: 'Innovation Hub, Floor 2',
        amenities: {
          hasProjector: true,
          hasWhiteboard: true,
          hasAC: true,
          hasWifi: true,
          hasLaptopCharger: true,
        },
        pricePerHour: 120,
        isActive: true,
      },
    ];

    await Room.insertMany(rooms);
    console.log(`${rooms.length} rooms added to database`);

    console.log('Database seeding completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
