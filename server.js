// TubePlanner V1.0 Backend
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const Video = require('./models/Video');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
// Why: cors allows frontend to talk to backend if they are on different ports (though here we serve static files).
// express.json() parses incoming JSON requests so we can use req.body.
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve index.html from root

// Connect to MongoDB
// Why: We need to connect to the database to store and retrieve data.
// We use process.env.MONGO_URI for production (Atlas) and localhost for development.
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/tubeplanner';

mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

// Routes

// GET: Fetch all videos
// Why: The frontend needs to display the list of all video ideas.
app.get('/api/videos', async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 }); // Newest first
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST: Create a new video
// Why: The user wants to add a new video idea to the list.
app.post('/api/videos', async (req, res) => {
  const { title, category } = req.body;
  
  const video = new Video({
    title,
    category
    // status defaults to 'Pending'
  });

  try {
    const newVideo = await video.save();
    res.status(201).json(newVideo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT: Update video status (Mark as Done)
// Why: When a video is completed, we update its status in the database.
app.put('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    video.status = 'Done'; // Update status
    const updatedVideo = await video.save();
    res.json(updatedVideo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE: Delete a video
// Why: If the user changes their mind, they can remove the video idea.
app.delete('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });
    
    res.json({ message: 'Video deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
