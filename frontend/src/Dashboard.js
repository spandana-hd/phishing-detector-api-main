import React, { useEffect } from "react";
import Chart from "chart.js/auto";
import "./App.css";

const Dashboard = () => {
  useEffect(() => {
    const ctx = document.getElementById("detectionChart").getContext("2d");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["9:43:16 pm", "9:44:05 pm", "9:44:20 pm"],
        datasets: [
          {
            label: "Phishing",
            data: [0, 0.56, 0.56],
            borderColor: "#FF4C4C",
            backgroundColor: "rgba(255,76,76,0.2)",
            fill: true,
            tension: 0.4,
          },
          {
            label: "Legitimate",
            data: [0.5, 0, 0],
            borderColor: "#4CAF50",
            backgroundColor: "rgba(76, 175, 80,0.2)",
            fill: true,
            tension: 0.4,
          },
          {
            label: "Domain Mismatch",
            data: [0, 0, 0],
            borderColor: "#FFA500",
            backgroundColor: "rgba(255,165,0,0.2)",
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: "#E0E0E0" } } },
        scales: {
          x: { ticks: { color: "#E0E0E0" } },
          y: { min: 0, max: 1, ticks: { color: "#E0E0E0" } },
        },
      },
    });
  }, []);

  return (
    <div className="container">
      <h1>🛡️ Phishing Email SOC Dashboard</h1>

      {/* Summary Cards */}
      <div className="cards">
        <div className="card"><h2>Total Emails</h2><p>3</p></div>
        <div className="card"><h2>Phishing</h2><p>2</p></div>
        <div className="card"><h2>Legitimate</h2><p>1</p></div>
        <div className="card"><h2>Domain Mismatch</h2><p>0</p></div>
        <div className="card"><h2>Avg Confidence</h2><p>54.21%</p></div>
      </div>

      {/* Email Analysis */}
      <div className="email-analyze">
        <h2>Analyze Email</h2>
        <textarea readOnly>
Dear Spandana,
We detected suspicious sign-in activity on your Microsoft account...
        </textarea>
        <div className="email-info">
          <div>From Email: cvbhh</div>
          <div>Reply-To Email: cvbhh</div>
          <div>Prediction: <span className="phishing">PHISHING</span></div>
          <div>Confidence: 56.31%</div>
          <div>Domain Mismatch: NO</div>
        </div>
      </div>

      {/* Chart */}
      <div className="chart">
        <h2>📈 Detection Trend</h2>
        <canvas id="detectionChart"></canvas>
      </div>

      {/* Analysis History */}
      <h2>📝 Analysis History</h2>
      <table>
        <thead>
          <tr><th>Time</th><th>Prediction</th><th>Confidence</th><th>From</th></tr>
        </thead>
        <tbody>
          <tr><td>9:44:20 pm</td><td className="phishing">PHISHING</td><td>56.31%</td><td>Microsoft phishing email</td></tr>
          <tr><td>9:44:05 pm</td><td className="phishing">PHISHING</td><td>56.31%</td><td>Repeated phishing email</td></tr>
          <tr><td>9:43:16 pm</td><td className="legit">LEGITIMATE</td><td>50.00%</td><td>Random test email</td></tr>
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
