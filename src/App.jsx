import { useState } from "react";
import SimulatorTab from "./components/SimulatorTab";
import VariablesTab from "./components/VariablesTab";

export default function App() {
  const [tab, setTab] = useState("simulator");
  const [amount, setAmount] = useState(10000);
  const [scenario, setScenario] = useState("base");

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      color: "#E8E8EC",
      fontFamily: "'DM Sans', 'SF Pro Display', -apple-system, sans-serif",
      padding: "24px 20px",
      boxSizing: "border-box",
    }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 4 }}>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2.5, textTransform: "uppercase", color: "#F7931A", fontFamily: "'DM Mono', monospace" }}>10AM PRO</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", fontFamily: "'DM Mono'" }}>|</span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: 1.5, fontFamily: "'DM Mono'" }}>INTELLIGENCE DASHBOARD</span>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 300, margin: "8px 0 4px", letterSpacing: -0.5 }}>
          Investment Return Projections
        </h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", margin: "0 0 20px", lineHeight: 1.5 }}>
          BTC · SOL · PLTR · TSLA · HOOD — Through December 2026
        </p>

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: 2, background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: 3, marginBottom: 24 }}>
          {[
            { id: "simulator", label: "📊 Return Simulator", desc: "Month-by-month projections" },
            { id: "variables", label: "🔬 Model Variables", desc: "What drives the predictions" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1,
              background: tab === t.id ? "rgba(255,255,255,0.08)" : "transparent",
              border: tab === t.id ? "1px solid rgba(255,255,255,0.12)" : "1px solid transparent",
              borderRadius: 8, padding: "10px 16px", cursor: "pointer", textAlign: "left", transition: "all 0.2s",
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: tab === t.id ? "#fff" : "rgba(255,255,255,0.4)" }}>{t.label}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", marginTop: 2 }}>{t.desc}</div>
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === "simulator" ? (
          <SimulatorTab amount={amount} setAmount={setAmount} scenario={scenario} setScenario={setScenario} />
        ) : (
          <VariablesTab />
        )}

        <div style={{ textAlign: "center", margin: "20px 0 8px", fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "'DM Mono'" }}>
          10AMPRO INTELLIGENCE · FEB 2026
        </div>
      </div>
    </div>
  );
}
