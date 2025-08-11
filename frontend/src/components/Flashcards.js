import React from 'react';

const Flashcards = ({ flashcards }) => {
    return (
        <div className="flashcards-container">
            <h2>Flashcards</h2>
            {flashcards.length > 0 ? (
                flashcards.map((card, index) => (
                    <div key={index} className="flashcard">
                        <div className="flashcard-question">
                            {card.question}
                        </div>
                        <div className="flashcard-answer">
                            {card.answer}
                        </div>
                    </div>
                ))
            ) : (
                <p>No flashcards available.</p>
            )}
        </div>
    );
};

export default Flashcards;