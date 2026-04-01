/**
 * Script to create the first Admin user
 * Usage: node scripts/createAdmin.js
 *
 * Run from the /backend directory with your .env set up.
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

// scripts/createAdmin.js (corrected)
const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    const User = require('../models/User');

    const email = process.env.ADMIN_EMAIL || 'admin@alumniportal.com';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';
    const name = process.env.ADMIN_NAME || 'Portal Admin';

    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`⚠️  Admin with email "${email}" already exists.`);
      process.exit(0);
    }

    // ✅ Pass plain password – the model will hash it
    await User.create({ name, email, password, role: 'admin', isActive: true });

    console.log('✅ Admin user created successfully!');
    console.log(`   Email:    ${email}`);
    console.log(`   Password: ${password}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error creating admin:', err.message);
    process.exit(1);
  }
};

createAdmin();