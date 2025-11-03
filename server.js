const express = require('express');
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/userModel'); // import model

const app = express();
app.use(cors());

//const PORT = 5000;
const PORT = process.env.PORT || 5000;
//const MONGO_URI = 'mongodb+srv://mernuser:pallavi123@cluster0.4val1e9.mongodb.net/?appName=Cluster0';

// ✅ Connect to MongoDB
// mongoose.connect(MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB Connection Error:', err));

app.use(express.json()); // <--- must come BEFORE routes

// ✅ Routes
app.get('/', (req, res) => {
  res.send('Welcome to Pallavi’s MERN API 🚀');
});

// 1️⃣ Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await User.find(); // fetch from MongoDB
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2️⃣ Add a new user
app.post('/users', async (req, res) => {
  try {
    const newUser = new User({ name: req.body.name });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 3️⃣ Delete a user
app.delete('/users/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Start server


app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
