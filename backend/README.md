# VidInsight Backend Documentation

## Overview
VidInsight is a web application that allows users to paste YouTube video links and generates summaries, quizzes, and flashcards based on the video content. This backend service is built using the MERN stack and provides the necessary API endpoints to support the frontend application.

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- MongoDB (local or cloud instance)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the backend directory:
   ```
   cd vidinsight/backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
1. Ensure your MongoDB server is running.
2. Start the backend server:
   ```
   npm start
   ```
3. The server will run on `http://localhost:5000` by default.

## API Endpoints

### Video Summary
- **Endpoint:** `POST /api/videos/summary`
- **Description:** Accepts a YouTube video link and returns a summary of the video content.
- **Request Body:**
  ```json
  {
    "videoLink": "https://www.youtube.com/watch?v=example"
  }
  ```
- **Response:**
  ```json
  {
    "summary": "This is a summary of the video."
  }
  ```

### Generate Quizzes
- **Endpoint:** `POST /api/videos/quizzes`
- **Description:** Generates quizzes based on the provided video link.
- **Request Body:**
  ```json
  {
    "videoLink": "https://www.youtube.com/watch?v=example"
  }
  ```
- **Response:**
  ```json
  {
    "quizzes": [
      {
        "question": "What is the main topic of the video?",
        "options": ["Option 1", "Option 2", "Option 3"],
        "answer": "Option 1"
      }
    ]
  }
  ```

### Generate Flashcards
- **Endpoint:** `POST /api/videos/flashcards`
- **Description:** Creates flashcards based on the video content.
- **Request Body:**
  ```json
  {
    "videoLink": "https://www.youtube.com/watch?v=example"
  }
  ```
- **Response:**
  ```json
  {
    "flashcards": [
      {
        "question": "What is the key concept?",
        "answer": "The key concept is..."
      }
    ]
  }
  ```

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.