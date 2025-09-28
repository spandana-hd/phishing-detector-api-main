import React, { useState } from "react";
import "./App.css";
import { Line } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";
import { FiMail, FiShield, FiTrendingUp, FiClock, FiUser, FiAward } from "react-icons/fi";

Chart.register(...registerables);

function App() {
  const [emailText, setEmailText] = useState("");
  const [fromEmail, setFromEmail] = useState("");
  const [replyTo, setReplyTo] = useState("");
  const [prediction, setPrediction] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    phishing: 0,
    legitimate: 0,
    domainMismatch: 0,
    avgConfidence: 0,
  });
  const [trendData, setTrendData] = useState({
    labels: [],
    phishing: [],
    legitimate: [],
    domainMismatch: [],
  });
  const [history, setHistory] = useState([]);
  const [aiInsight, setAiInsight] = useState("Awaiting analysis...");

  // Mock analyze email
  const analyzeEmail = () => {
    if (!emailText || !fromEmail) return;

    const random = Math.random();
    const pred = random > 0.5 ? "PHISHING" : "LEGITIMATE";
    const conf = Math.floor(random * 100);

    setPrediction(pred);
    setConfidence(conf);

    const newStats = { ...stats };
    newStats.total += 1;
    if (pred === "PHISHING") newStats.phishing += 1;
    else newStats.legitimate += 1;
    newStats.avgConfidence = Math.floor(
      (newStats.avgConfidence * (newStats.total - 1) + conf) / newStats.total
    );
    setStats(newStats);

    // Update trend chart (max 10 points)
    const timeLabel = new Date().toLocaleTimeString();
    setTrendData((prev) => ({
      labels: [...prev.labels, timeLabel].slice(-10),
      phishing: [...prev.phishing, pred === "PHISHING" ? 1 : 0].slice(-10),
      legitimate: [...prev.legitimate, pred === "LEGITIMATE" ? 1 : 0].slice(-10),
      domainMismatch: [...prev.domainMismatch, 0].slice(-10),
    }));

    // Add to history
    setHistory((prev) => [
      { time: timeLabel, from: fromEmail, replyTo, prediction: pred, confidence: conf },
      ...prev,
    ]);

    // Update AI insight
    setAiInsight(
      pred === "PHISHING"
        ? "⚠️ This email seems suspicious. Take caution!"
        : "✅ This email appears legitimate."
    );

    // Clear fields
    setEmailText("");
    setFromEmail("");
    setReplyTo("");
  };

  const chartData = {
    labels: trendData.labels,
    datasets: [
      {
        label: "Phishing",
        data: trendData.phishing,
        borderColor: "rgba(255,77,79,0.9)",
        backgroundColor: "rgba(255,77,79,0.3)",
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 10,
      },
      {
        label: "Legitimate",
        data: trendData.legitimate,
        borderColor: "rgba(0,200,83,0.9)",
        backgroundColor: "rgba(0,200,83,0.3)",
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 10,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: "bottom",
        labels: { color: "#58a6ff", boxWidth: 12, padding: 10 },
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "#161b22",
        titleColor: "#58a6ff",
        bodyColor: "#fff",
      },
    },
    animation: { duration: 600, easing: "easeOutQuart" },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } },
      y: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" }, beginAtZero: true },
    },
  };

  return (
    <div className="App">
      {/* Header */}
      <header>
        <h1>🛡️ Phishing Email SOC Dashboard</h1>
      </header>

      {/* Stats Cards */}
      <section className="stats-cards">
        <div className="card">
          <FiMail className="icon" />
          <h3>Total Emails</h3>
          <p>{stats.total}</p>
        </div>
        <div className="card">
          <FiShield className="icon" />
          <h3>Phishing</h3>
          <p>{stats.phishing}</p>
        </div>
        <div className="card">
          <FiTrendingUp className="icon" />
          <h3>Legitimate</h3>
          <p>{stats.legitimate}</p>
        </div>
        <div className="card">
          <FiClock className="icon" />
          <h3>Avg Confidence</h3>
          <p>{stats.avgConfidence}%</p>
        </div>
        <div className="card">
          <FiUser className="icon" />
          <h3>Domain Mismatch</h3>
          <p>{stats.domainMismatch}</p>
        </div>
        <div className="card">
          <FiAward className="icon" />
          <h3>AI Insight</h3>
          <p>{aiInsight}</p>
        </div>
      </section>

      {/* Email Analysis Form */}
      <section className="email-form">
        <textarea
          placeholder="Paste email text..."
          value={emailText}
          onChange={(e) => setEmailText(e.target.value)}
        />
        <input
          type="email"
          placeholder="From Email"
          value={fromEmail}
          onChange={(e) => setFromEmail(e.target.value)}
        />
        <input
          type="email"
          placeholder="Reply-To Email"
          value={replyTo}
          onChange={(e) => setReplyTo(e.target.value)}
        />
        <button onClick={analyzeEmail}>Analyze Email</button>
        {prediction && (
          <div className="result">
            <h3>Prediction: {prediction}</h3>
            <p>Confidence: {confidence}%</p>
          </div>
        )}
      </section>

      {/* Detection Trend */}
      <section className="trend-chart">
        <h2>📈 Detection Trend</h2>
        <Line data={chartData} options={chartOptions} height={150} />
      </section>

      {/* Email History */}
      <section className="history">
        <h2>📜 Email History</h2>
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>From</th>
              <th>Reply-To</th>
              <th>Prediction</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item, idx) => (
              <tr key={idx}>
                <td>{item.time}</td>
                <td>{item.from}</td>
                <td>{item.replyTo}</td>
                <td>{item.prediction}</td>
                <td>{item.confidence}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
