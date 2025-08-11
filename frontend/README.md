# VidInsight Frontend Documentation

## Overview
VidInsight is a web application that allows users to paste YouTube video links and generates summaries, quizzes, and flashcards based on the video content. This document provides instructions for setting up and using the frontend part of the application.

## Features
- **Video Summary**: Automatically generates a summary of the YouTube video content.
- **Quizzes**: Creates quizzes based on the summarized content to enhance learning.
- **Flashcards**: Generates flashcards for quick revision of key concepts from the video.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation
1. Navigate to the frontend directory:
   ```
   cd vidinsight/frontend
   ```

2. Install the required dependencies:
   ```
   npm install
   ```

### Running the Application
To start the frontend application, run the following command:
```
npm start
```
This will launch the application in your default web browser at `http://localhost:3000`.

### Usage
1. Paste a YouTube video link into the designated input field.
2. Click on the "Generate Summary" button to retrieve the summary of the video.
3. Access the quizzes and flashcards generated based on the video content through their respective components.

## Folder Structure
- **src**: Contains all the source code for the frontend application.
  - **components**: Contains React components for Summary, Quiz, and Flashcards.
  - **App.js**: Main application component.
  - **index.js**: Entry point for the React application.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any improvements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.