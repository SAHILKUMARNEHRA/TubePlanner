# 🚀 TubePlanner - Content Management Dashboard

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green.svg)
![Status](https://img.shields.io/badge/Status-Live-brightgreen.svg)

> A professional full-stack content management system designed for YouTubers and Content Creators to streamline their video production workflow.

---

## 📖 Table of Contents
- [About](#-about)
- [Live Demo](#-live-demo)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Folder Structure](#-folder-structure)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 About
**TubePlanner** is a dedicated dashboard that helps creators organize their video ideas. Instead of using scattered notes or spreadsheets, TubePlanner provides a centralized, visual interface to track content from "Idea" to "Done". 

It is built with a focus on **simplicity, performance, and clean UI/UX**, utilizing a modern tech stack without the overhead of heavy frontend frameworks.

---

## 🌐 Live Demo
Check out the live application deployed on Render:
👉 **[TubePlanner Live Dashboard](https://tubeplanner.onrender.com/)**

---

## ✨ Key Features

### 🎬 Content Management
- **Create Ideas:** Quickly add new video concepts with a Title and Category.
- **Visual Dashboard:** View all video plans in an elegant, responsive card grid.
- **Status Tracking:** One-click status updates to mark videos as "Pending" or "Done".
- **Clean Up:** Easily delete ideas that are no longer relevant.

### 🎨 UI/UX Design
- **Modern Aesthetic:** Features a clean, "Glassmorphism" inspired design with a light gray theme.
- **Interactive Elements:** Smooth hover effects on cards and buttons for a polished feel.
- **Responsive:** Adapts seamlessly to different screen sizes.
- **Visual Feedback:** Color-coded badges (Yellow for Pending, Green for Done) for instant status recognition.

---

## 🛠 Tech Stack

| Category | Technologies |
|----------|--------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Backend** | Node.js, Express.js (REST API) |
| **Database** | MongoDB, Mongoose ODM |
| **Deployment** | Render (Web Service), MongoDB Atlas (Cloud DB) |
| **Version Control** | Git, GitHub |

---

## 🚀 Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or higher) installed.
- [MongoDB](https://www.mongodb.com/try/download/community) installed locally OR a MongoDB Atlas connection string.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SAHILKUMARNEHRA/TubePlanner.git
   cd TubePlanner
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment**
   - The app uses a default local MongoDB connection (`mongodb://localhost:27017/tubeplanner`).
   - For production or cloud DB, create a `.env` file (optional for local if hardcoded in server.js fallback) or set environment variables:
     ```
     MONGO_URI=your_mongodb_connection_string
     PORT=3000
     ```

4. **Run the Application**
   ```bash
   npm start
   ```

5. **Access the Dashboard**
   Open your browser and navigate to:
   `http://localhost:3000`

---

## 🔌 API Documentation

The backend exposes a RESTful API to manage video resources.

| Method | Endpoint | Description | Body Parameters |
|:------:|:---------|:------------|:----------------|
| **GET** | `/api/videos` | Fetch all video ideas | N/A |
| **POST** | `/api/videos` | Create a new video | `{ "title": "...", "category": "..." }` |
| **PUT** | `/api/videos/:id` | Update status to "Done" | N/A |
| **DELETE** | `/api/videos/:id` | Delete a video | N/A |

---

## 📂 Folder Structure

```
TubePlanner/
├── models/
│   └── Video.js        # Mongoose Schema for Video Data
├── node_modules/       # Dependencies
├── .gitignore          # Git ignore rules
├── index.html          # Main Frontend Interface
├── package.json        # Project Metadata & Scripts
├── README.md           # Project Documentation
└── server.js           # Backend Server & API Routes
```

---

## 🔮 Future Improvements
- [ ] **User Authentication:** Allow multiple users to have private dashboards.
- [ ] **Drag & Drop:** Kanban-style board for moving videos between statuses.
- [ ] **Edit Functionality:** Edit video titles and categories after creation.
- [ ] **Dark Mode:** Toggle between Light and Dark themes.

---

## 👨‍💻 Author

**Sahil Kumar Nehra**
- **GitHub:** [SAHILKUMARNEHRA](https://github.com/SAHILKUMARNEHRA)
- **Role:** Full-Stack Developer

---

*Built with ❤️ for the Final Year Project.*
