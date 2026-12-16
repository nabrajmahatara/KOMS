import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

import MenuCategory from '../modules/menu/menu-category.model.js';
import MenuItem from '../modules/menu/menu-item.model.js';
import Table from '../modules/table/table.model.js';
import User from '../modules/auth/user.model.js';

const categories = [
  { name: 'Starters', displayOrder: 1 },
  { name: 'Main Course', displayOrder: 2 },
  { name: 'Desserts', displayOrder: 3 },
  { name: 'Beverages', displayOrder: 4 },
];

const menuItemsByCategory = {
  Starters: [
    { name: 'Spring Rolls', price: 350, description: 'Crispy vegetable spring rolls', prepTimeMinutes: 10 },
    { name: 'Chicken Wings', price: 450, description: 'Spicy buffalo chicken wings', prepTimeMinutes: 15 },
    { name: 'Garlic Bread', price: 200, description: 'Toasted bread with garlic butter', prepTimeMinutes: 8 },
  ],
  'Main Course': [
    { name: 'Grilled Chicken', price: 650, description: 'Herb-marinated grilled chicken breast', prepTimeMinutes: 25 },
    { name: 'Pasta Carbonara', price: 550, description: 'Classic creamy pasta with bacon', prepTimeMinutes: 20 },
    { name: 'Vegetable Curry', price: 400, description: 'Mixed vegetables in spiced gravy', prepTimeMinutes: 20 },
  ],
  Desserts: [
    { name: 'Chocolate Brownie', price: 300, description: 'Warm brownie with ice cream', prepTimeMinutes: 10 },
    { name: 'Cheesecake', price: 350, description: 'New York style cheesecake', prepTimeMinutes: 5 },
  ],
  Beverages: [
    { name: 'Fresh Juice', price: 180, description: 'Seasonal fresh fruit juice', prepTimeMinutes: 5 },
    { name: 'Iced Tea', price: 150, description: 'Lemon iced tea', prepTimeMinutes: 3 },
    { name: 'Coffee', price: 200, description: 'Freshly brewed coffee', prepTimeMinutes: 5 },
  ],
};

const tables = [
  { name: 'T1', capacity: 2 },
  { name: 'T2', capacity: 4 },
  { name: 'T3', capacity: 4 },
  { name: 'T4', capacity: 6 },
  { name: 'T5', capacity: 8 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const existingOwner = await User.findOne({ role: 'owner' });
    if (!existingOwner) {
      await User.create({
        username: 'admin',
        email: 'admin@koms.local',
        password: 'Admin@1234',
        role: 'owner',
      });
      console.log('Created default owner account (admin / Admin@1234)');
    } else {
      console.log('Owner account already exists, skipping');
    }

    const existingCategories = await MenuCategory.countDocuments();
    if (existingCategories === 0) {
      const createdCategories = await MenuCategory.insertMany(categories);
      console.log(`Inserted ${createdCategories.length} menu categories`);

      const categoryMap = new Map(createdCategories.map((c) => [c.name, c._id]));
      const allItems = [];
      for (const [catName, items] of Object.entries(menuItemsByCategory)) {
        for (const item of items) {
          allItems.push({ ...item, category: categoryMap.get(catName) });
        }
      }
      const createdItems = await MenuItem.insertMany(allItems);
      console.log(`Inserted ${createdItems.length} menu items`);
    } else {
      console.log('Menu categories already exist, skipping');
    }

    const existingTables = await Table.countDocuments();
    if (existingTables === 0) {
      const createdTables = await Table.insertMany(tables);
      console.log(`Inserted ${createdTables.length} tables`);
    } else {
      console.log('Tables already exist, skipping');
    }

    console.log('Seed completed successfully');
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

seed();
