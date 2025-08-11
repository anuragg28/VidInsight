import React from 'react';

const Summary = ({ summary }) => {
    return (
        <div className="summary-container">
            <h2>Video Summary</h2>
            <p>{summary}</p>
        </div>
    );
};

export default Summary;