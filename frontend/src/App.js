import React, { useState } from 'react';

import Summary from './components/Summary';
import Quiz from './components/Quiz';
import Flashcards from './components/Flashcards';

function App() {
    
    const [videoLink, setVideoLink] = useState('');
    const [summary, setSummary] = useState(null);
    const [quizzes, setQuizzes] = useState([]);
    const [flashcards, setFlashcards] = useState([]);

    const handleVideoLinkChange = (event) => {
        setVideoLink(event.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        // Call backend API to process the video link and get summary, quizzes, and flashcards
        // Example API calls (you need to implement these in your backend)
        // const summaryResponse = await fetch('/api/video/summary', { method: 'POST', body: JSON.stringify({ link: videoLink }) });
        // const quizzesResponse = await fetch('/api/video/quizzes', { method: 'POST', body: JSON.stringify({ link: videoLink }) });
        // const flashcardsResponse = await fetch('/api/video/flashcards', { method: 'POST', body: JSON.stringify({ link: videoLink }) });

        // setSummary(await summaryResponse.json());
        // setQuizzes(await quizzesResponse.json());
        // setFlashcards(await flashcardsResponse.json());
    };

    return (
        <div>
            <h1>VidInsight</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={videoLink}
                    onChange={handleVideoLinkChange}
                    placeholder="Paste YouTube video link here"
                />
                <button type="submit">Generate Insights</button>
            </form>
            {summary && <Summary summary={summary} />}
            {quizzes.length > 0 && <Quiz quizzes={quizzes} />}
            {flashcards.length > 0 && <Flashcards flashcards={flashcards} />}
        </div>
    );
}

export default App;