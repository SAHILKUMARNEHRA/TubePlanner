// Video Schema Model
const mongoose = require('mongoose');

// Define the schema for a Video
// Why: Schemas define the structure of documents in MongoDB.
const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true // Title is mandatory
  },
  category: {
    type: String,
    enum: ['Tech', 'Vlog', 'Gaming'], // Only these values are allowed
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Done'], // Track if video is pending or finished
    default: 'Pending' // Default status is Pending
  },
  createdAt: {
    type: Date,
    default: Date.now // Automatically set the date when created
  }
});

// Create the model
// Why: Models are fancy constructors compiled from Schema definitions.
// An instance of a model is called a document.
const Video = mongoose.model('Video', videoSchema);

module.exports = Video;
