# Vishualize - Google Gen AI Integration Project

A full-stack application with Node.js TypeScript backend and React TypeScript frontend, integrated with Google Generative AI SDK.

## Project Structure

```
Vishualize/
├── backend/          # Node.js TypeScript backend
├── frontend/         # React TypeScript frontend
└── README.md
```

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google AI API Key

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```
PORT=3001
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Running the Application

**Backend:**
```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:3001`

**Frontend:**
```bash
cd frontend
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

- `POST /api/chat` - Send a message to Google Gen AI and get a response

## Getting Your Google AI API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to your `.env` file in the backend directory

## Technologies Used

- **Backend:** Node.js, Express, TypeScript, Google Generative AI SDK
- **Frontend:** React, TypeScript, Axios

