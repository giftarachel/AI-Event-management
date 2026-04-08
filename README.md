# AI Event Planner 🚀

A complete AI-Based Event Management Web Application built with the MERN stack and OpenAI.

## Prerequisites

- Node.js (v18+)
- MongoDB (Running locally or MongoDB Atlas URI)
- OpenAI API Key

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Open the `backend/.env` file and replace `your_openai_api_key_here` with your actual OpenAI API Key. You can also update the `MONGODB_URI` if your MongoDB is not running locally on the default port.
4. Start the backend server:
   ```bash
   node server.js
   ```
   *You should see "Connected to MongoDB" and "Server running on port 5000".*

### 2. Frontend Setup

1. Open a **new** terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Click the local link provided by Vite (usually `http://localhost:5173`) to open the app in your browser!

---

## 🎨 Theme Details
- Designed using exactly your requested "White + Ombre Gradient" (`light purple → light blue → white`).
- Uses `backdrop-blur` for the clean Glassmorphism.

## ⚙️ Features
- **Real LLM Integration**: The API uses the OpenAI Node SDK to fetch real, dynamic JSON configurations.
- **Dynamic Charting**: Uses Chart.js to render event budgets instantly.
- **Real-time Navigation**: Leveraging React-Router, the app dynamically forwards the returned plan object straight to the Dashboard view. Everything displayed is actual data fetched by the server. 
