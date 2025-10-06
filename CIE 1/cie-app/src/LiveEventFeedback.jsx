import React, { useState, useEffect } from 'react';
import './LiveEventFeedback.css';

const feedbackOptions = ['Excellent', 'Good', 'Average', 'Poor'];

export default function LiveEventFeedback() {
    const [firstName, setFirstName] = useState('');
    const [surname, setSurname] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());
    const [feedbackCounts, setFeedbackCounts] = useState({
        Excellent: 0,
        Good: 0,
        Average: 0,
        Poor: 0,
    });
    const [userVoteCount, setUserVoteCount] = useState(0);

    // clock update every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Simulated feedback every 2 seconds
    useEffect(() => {
        const simulation = setInterval(() => {
            const randomCategory = feedbackOptions[Math.floor(Math.random() * feedbackOptions.length)];
            setFeedbackCounts(prev => ({
                ...prev,
                [randomCategory]: prev[randomCategory] + 1,
            }));
        }, 2000);
        return () => clearInterval(simulation);
    }, []);

    const handleFeedbackClick = category => {
        setFeedbackCounts(prev => ({
            ...prev,
            [category]: prev[category] + 1,
        }));
        setUserVoteCount(prev => prev + 1);
    };

    const handleIncrement = () => setUserVoteCount(prev => prev + 1);
    const handleDecrement = () => setUserVoteCount(prev => (prev > 0 ? prev - 1 : 0));
    const handleReset = () => setUserVoteCount(0);
    const handleIncrementByFive = () => setUserVoteCount(prev => prev + 5);

    return (
        <div className="dashboard-container">
            <h1> Live Event Feedback Dashboard</h1>

            {/* Greeting Section */}
            <div className="dashboard-section">
                <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    className="dashboard-input"
                />
                <input
                    type="text"
                    placeholder="Surname"
                    value={surname}
                    onChange={e => setSurname(e.target.value)}
                    className="dashboard-input"
                />
                {firstName && surname && (
                    <h2 className="dashboard-greeting">➤ Welcome, {firstName} {surname} !</h2>
                )}
            </div>

            {/* Live Clock */}
            <div className="dashboard-section">
                <h3> Current Time: {currentTime.toLocaleString()}</h3>
            </div>

            {/* Feedback Voting Panel */}
            <div className="dashboard-section">
                <h3> Rate the Session Quality:</h3>
                <div className="button-row">
                    {feedbackOptions.map(option => (
                        <button
                            key={option}
                            onClick={() => handleFeedbackClick(option)}
                            className="feedback-button"
                        >
                            {option}
                        </button>
                    ))}
                </div>
                <div>
                    {feedbackOptions.map(option => (
                        <p key={option}>
                            {option}: {feedbackCounts[option]} votes
                        </p>
                    ))}
                </div>
            </div>

            {/* Counter Panel */}
            <div className="dashboard-section">
                <h3> Your Feedback Submissions: {userVoteCount}</h3>
                <div className="button-row">
                    <button onClick={handleIncrement} className="counter-button">Increment</button>
                    <button onClick={handleDecrement} className="counter-button">Decrement</button>
                    <button onClick={handleReset} className="counter-button">Reset</button>
                    <button onClick={handleIncrementByFive} className="counter-button">Increment by 5</button>
                </div>
            </div>
        </div>
    );
}
