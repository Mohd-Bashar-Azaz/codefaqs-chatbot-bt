# CodeFAQ Chatbot Backend

This is the backend service for a chatbot application that supports both FAQ-style conversations and AI-powered chat responses. It is built with Node.js, Express, MongoDB, and the Google Gemini API.

## Features

- Stores chat messages in MongoDB
- Supports two conversation modes:
  - FAQ mode for predefined FAQ interactions
  - AI mode for Gemini-generated responses
- Exposes REST API routes for fetching messages and saving chat history
- CORS enabled for frontend integration

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- Google Generative AI SDK
- dotenv for environment configuration
- nodemon for development

## Project Structure

- server.js: Starts the Express server and mounts routes
- routes/chatRoutes.js: Defines API endpoints
- controllers/chatController.js: Handles message retrieval, FAQ saving, and AI response generation
- models/Message.js: Mongoose schema for chat messages
- config/db.js: MongoDB connection setup

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a .env file in the project root and add the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_google_gemini_api_key
   ```

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run at:
```bash
http://localhost:5000
```

## API Endpoints

### Health Check
- GET /
  - Returns a simple message confirming the server is running

### Get Messages
- GET /api/messages?mode=FAQ
- GET /api/messages?mode=AI
  - Retrieves saved messages filtered by mode

### Save FAQ Messages
- POST /api/faq-messages
  - Request body:
    ```json
    {
      "userMessage": "What is your refund policy?",
      "botMessage": "You can request a refund within 30 days."
    }
    ```

### Generate AI Response
- POST /api/ai-chat
  - Request body:
    ```json
    {
      "message": "Explain how this chatbot works"
    }
    ```
  - Returns the Gemini-generated answer and saves the conversation to MongoDB

## Notes

- The backend expects a valid MongoDB connection string and Gemini API key to function properly.
- Message history is stored with fields such as text, sender, mode, and createdAt.

## License

This project is licensed under ISC.
