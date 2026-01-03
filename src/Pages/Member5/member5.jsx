import React from 'react';
import './member5.css';

// Member 05: Analytics Dashboard & User Insights
const Member5 = () => {
    // Simulated Data
    const activityLog = [
        { id: 1, action: "Completed Quiz", date: "2024-03-10 10:30 AM", details: "Score: 5/5" },
        { id: 2, action: "Read Article", date: "2024-03-09 02:15 PM", details: "Topic: Black Holes" },
        { id: 3, action: "Viewed Event", date: "2024-03-08 08:00 PM", details: "Jupiter Opposition" },
    ];

    const masteryData = [
        { topic: "Solar System", strength: 85 },
        { topic: "Deep Space", strength: 40 },
        { topic: "Rocketry", strength: 65 },
        { topic: "Astrophysics", strength: 20 },
    ];

    const downloadReport = () => {
        alert("Generating PDF Report... (Simulated)");
    };

    return (
        <div className="member5-container">
            <header className="analytics-header">
                <h1>Learning Analytics</h1>
                <button className="report-btn" onClick={downloadReport}>
                    📄 Download Report
                </button>
            </header>

            <div className="analytics-grid">
                {/* Chart Section - Simulated with CSS Bars for simplicity/reliability without libraries */}
                <section className="chart-card">
                    <h2>Quiz Performance (Last 30 Days)</h2>
                    <div className="simple-chart">
                        <div className="chart-bar" style={{ height: '60%' }} title="Day 1: 60%"></div>
                        <div className="chart-bar" style={{ height: '80%' }} title="Day 5: 80%"></div>
                        <div className="chart-bar" style={{ height: '40%' }} title="Day 10: 40%"></div>
                        <div className="chart-bar" style={{ height: '90%' }} title="Day 15: 90%"></div>
                        <div className="chart-bar" style={{ height: '75%' }} title="Day 20: 75%"></div>
                        <div className="chart-bar" style={{ height: '85%' }} title="Day 25: 85%"></div>
                        <div className="chart-label">Time</div>
                    </div>
                </section>

                {/* Heatmap Section */}
                <section className="heatmap-card">
                    <h2>Topic Mastery Heatmap</h2>
                    <div className="heatmap-grid">
                        {masteryData.map((item, index) => (
                            <div key={index} className="heatmap-item">
                                <div className="topic-name">{item.topic}</div>
                                <div className="progress-bg">
                                    <div
                                        className={`progress-fill ${item.strength > 70 ? 'high' : item.strength > 40 ? 'med' : 'low'}`}
                                        style={{ width: `${item.strength}%` }}
                                    ></div>
                                </div>
                                <span className="percentage">{item.strength}%</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Activity Log */}
                <section className="activity-card">
                    <h2>Recent Activity</h2>
                    <ul className="activity-list">
                        {activityLog.map(log => (
                            <li key={log.id} className="activity-item">
                                <div className="activity-icon">📅</div>
                                <div className="activity-content">
                                    <h4>{log.action}</h4>
                                    <p>{log.details}</p>
                                </div>
                                <span className="activity-time">{log.date}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default Member5;
