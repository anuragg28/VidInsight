# VidInsight

VidInsight is a web application designed to provide insights from YouTube videos. By simply pasting a YouTube video link, users can receive a summary of the video's content, generate quizzes based on that content, and create flashcards for effective studying.

## Features

- **Video Summary**: Automatically generates a concise summary of the YouTube video's content.
- **Quizzes**: Creates quizzes to test knowledge based on the video content.
- **Flashcards**: Generates flashcards for users to study key concepts from the video.

## Technology Stack

- **Frontend**: Built with React, utilizing components for a seamless user experience.
- **Backend**: Developed using Node.js and Express, with MongoDB for data storage.

## Project Structure

```
vidinsight
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── app.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Setup Instructions

### Backend

1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

### Frontend

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the frontend application:
   ```
   npm start
   ```

## API Endpoints

- **POST /api/videos/summary**: Generate a summary for a given YouTube video link.
- **POST /api/videos/quizzes**: Generate quizzes based on the video content.
- **POST /api/videos/flashcards**: Create flashcards from the video content.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.