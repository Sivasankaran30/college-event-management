require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const User = require('./models/User');
const Event = require('./models/Event');
const bcrypt = require('bcrypt');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const DEFAULT_MONGO = 'mongodb://127.0.0.1:27017/college_events';
const mongoUri = process.env.MONGO_URI || DEFAULT_MONGO;

if (!process.env.MONGO_URI) {
  console.warn('Warning: MONGO_URI not set in .env — falling back to local MongoDB:', DEFAULT_MONGO);
}

(async () => {
  try {
    await connectDB(mongoUri);

    // Seed admin user if not present
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@college.edu';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash(adminPassword, salt);
      admin = new User({ name: 'Admin', email: adminEmail, password: hashed, role: 'admin' });
      await admin.save();
      console.log('Seeded admin user:', adminEmail);
    }

    // Seed default events if none exist
    const eventsCount = await Event.countDocuments();
    if (eventsCount === 0) {
      const now = new Date();
      const events = [
        { title: 'Hackathon 2026', description: '48-hour coding challenge for students.', date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), createdBy: admin._id },
        { title: 'Web Development Workshop', description: 'Hands-on workshop: React + Node basics.', date: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), createdBy: admin._id },
        { title: 'AI/ML Seminar', description: 'Industry speaker on AI trends.', date: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000), createdBy: admin._id }
      ];
      await Event.insertMany(events);
      console.log('Seeded default events');
    }

    app.use('/api/auth', authRoutes);
    app.use('/api/events', eventRoutes);

    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ message: 'Server error' });
    });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err.message || err);
    process.exit(1);
  }
})();
