import React from 'react';

const Quiz = ({ quizzes }) => {
    return (
        <div>
            <h2>Quizzes</h2>
            {quizzes.length > 0 ? (
                quizzes.map((quiz, index) => (
                    <div key={index} className="quiz-item">
                        <h3>{quiz.question}</h3>
                        <ul>
                            {quiz.options.map((option, i) => (
                                <li key={i}>{option}</li>
                            ))}
                        </ul>
                    </div>
                ))
            ) : (
                <p>No quizzes available. Please generate a summary first.</p>
            )}
        </div>
    );
};

export default Quiz;