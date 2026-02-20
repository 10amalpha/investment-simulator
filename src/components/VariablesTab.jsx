import { useState } from "react";
import {
  XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, BarChart, Bar,
} from "recharts";
import { ASSETS } from "../data/assets";
import {
  MACRO_VARIABLES, ASSET_VARIABLES, SEASONALITY_DATA,
  CATALYST_TIMELINE, WEIGHT_CATEGORIES,
} from "../data/variables";
import { fmtPrice } from "../utils/format";
import { cardStyle, labelStyle } from "../utils/styles";

const impactColor = (impact) => {
  if (impact === "bullish") return "#00C805";
  if (impact === "bearish") return "#FF3B30";
  return "#FFB300";
};

const scoreColor = (s) => s > 0 ? "#00C805" : s < 0 ? "#FF3B30" : "rgba(255,255,255,0.4)";

export default function VariablesTab() {
  const [expandedMacro, setExpandedMacro] = useState(null);
  const [expandedAsset, setExpandedAsset] = useState("BTC");
  const [expandedVar, setExpandedVar] = useState(null);

  return (
    <>
      {/* Model Weight Breakdown */}
      <div style={cardStyle}>
        <div style={labelStyle}>MODEL WEIGHT BREAKDOWN</div>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, margin: "0 0 14px" }}>
          Each monthly price projection is derived from four weighted input categories. Macro liquidity is the dominant driver — it explains ~40% of variance across all five assets.
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {WEIGHT_CATEGORIES.map(c => (
            <div key={c.name} style={{ flex: "1 1 140px", background: `${c.color}10`, border: `1px solid ${c.color}30`, borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "'DM Mono'", color: c.color }}>{c.weight}%</div>
              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 2 }}>{c.name}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginTop: 4, lineHeight: 1.4 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Macro Variables */}
      <div style={cardStyle}>
        <div style={labelStyle}>MACRO LIQUIDITY VARIABLES</div>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, margin: "0 0 14px" }}>
          These variables drive the overall risk-asset environment. Net liquidity direction matters more than individual fundamentals for the next 10 months.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {MACRO_VARIABLES.map(v => {
            const isOpen = expandedMacro === v.id;
            return (
              <div key={v.id} style={{ background: isOpen ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 8, overflow: "hidden" }}>
                <div onClick={() => setExpandedMacro(isOpen ? null : v.id)} style={{ padding: "10px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 6, height: 6, borderRadius: 3, background: impactColor(v.impact), flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{v.name}</div>
                    <div style={{ fontSize: 11, fontFamily: "'DM Mono'", color: "rgba(255,255,255,0.5)", marginTop: 1 }}>{v.value} · {v.direction}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ fontSize: 10, fontFamily: "'DM Mono'", padding: "2px 8px", borderRadius: 4, background: `${impactColor(v.impact)}15`, color: impactColor(v.impact), fontWeight: 600 }}>
                      {v.impact.toUpperCase()}
                    </div>
                    <div style={{ width: 60 }}>
                      <div style={{ height: 4, borderRadius: 2, background: "rgba(255,255,255,0.06)" }}>
                        <div style={{ height: 4, borderRadius: 2, background: impactColor(v.impact), width: `${v.weight * 10}%`, transition: "width 0.3s" }} />
                      </div>
                      <div style={{ fontSize: 9, fontFamily: "'DM Mono'", color: "rgba(255,255,255,0.3)", textAlign: "right", marginTop: 2 }}>wt: {v.weight}/10</div>
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▼</div>
                  </div>
                </div>
                {isOpen && (
                  <div style={{ padding: "0 14px 12px 30px" }}>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{v.detail}</div>
                    <div style={{ fontSize: 10, fontFamily: "'DM Mono'", color: "rgba(255,255,255,0.25)", marginTop: 6 }}>Source: {v.source}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Asset-Specific Variables */}
      <div style={cardStyle}>
        <div style={labelStyle}>ASSET-SPECIFIC VARIABLES</div>
        <div style={{ display: "flex", gap: 4, marginBottom: 14, flexWrap: "wrap" }}>
          {Object.entries(ASSETS).map(([k, a]) => (
            <button key={k} onClick={() => { setExpandedAsset(k); setExpandedVar(null); }} style={{
              flex: "1 1 60px", background: expandedAsset === k ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.02)",
              border: expandedAsset === k ? `1px solid ${a.chartColor || a.color}50` : "1px solid rgba(255,255,255,0.06)",
              borderRadius: 8, padding: "8px 12px", cursor: "pointer", textAlign: "center",
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: expandedAsset === k ? (a.chartColor || a.color) : "rgba(255,255,255,0.5)" }}>{a.ticker}</div>
            </button>
          ))}
        </div>

        {/* Net score */}
        {expandedAsset && (() => {
          const vars = ASSET_VARIABLES[expandedAsset];
          const maxScore = vars.filter(v => v.score > 0).reduce((s, v) => s + v.score, 0);
          const minScore = vars.filter(v => v.score < 0).reduce((s, v) => s + v.score, 0);
          const netScore = maxScore + minScore;
          return (
            <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 100px", background: "rgba(0,200,5,0.06)", border: "1px solid rgba(0,200,5,0.15)", borderRadius: 8, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono'", letterSpacing: 1 }}>BULLISH SCORE</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#00C805", fontFamily: "'DM Mono'" }}>+{maxScore}</div>
              </div>
              <div style={{ flex: "1 1 100px", background: "rgba(255,59,48,0.06)", border: "1px solid rgba(255,59,48,0.15)", borderRadius: 8, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono'", letterSpacing: 1 }}>BEARISH SCORE</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "#FF3B30", fontFamily: "'DM Mono'" }}>{minScore}</div>
              </div>
              <div style={{ flex: "1 1 100px", background: netScore >= 0 ? "rgba(0,200,5,0.06)" : "rgba(255,59,48,0.06)", border: `1px solid ${netScore >= 0 ? "rgba(0,200,5,0.15)" : "rgba(255,59,48,0.15)"}`, borderRadius: 8, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono'", letterSpacing: 1 }}>NET SCORE</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: netScore >= 0 ? "#00C805" : "#FF3B30", fontFamily: "'DM Mono'" }}>{netScore >= 0 ? "+" : ""}{netScore}</div>
              </div>
            </div>
          );
        })()}

        {expandedAsset && (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {ASSET_VARIABLES[expandedAsset].map(v => {
              const isOpen = expandedVar === v.id;
              return (
                <div key={v.id} style={{ background: isOpen ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 8, overflow: "hidden" }}>
                  <div onClick={() => setExpandedVar(isOpen ? null : v.id)} style={{ padding: "10px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8, background: `${scoreColor(v.score)}12`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: 700, fontFamily: "'DM Mono'", color: scoreColor(v.score), flexShrink: 0,
                    }}>
                      {v.score > 0 ? `+${v.score}` : v.score}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{v.name}</div>
                      <div style={{ fontSize: 11, fontFamily: "'DM Mono'", color: "rgba(255,255,255,0.5)", marginTop: 1 }}>{v.value}</div>
                    </div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>▼</div>
                  </div>
                  {isOpen && (
                    <div style={{ padding: "0 14px 12px 56px" }}>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>{v.detail}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Seasonality Chart */}
      <div style={cardStyle}>
        <div style={labelStyle}>HISTORICAL MONTHLY SEASONALITY (AVG % RETURN)</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={SEASONALITY_DATA} margin={{ top: 4, right: 8, bottom: 0, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
            <Tooltip content={({ active, payload, label }) => {
              if (!active || !payload?.length) return null;
              return (
                <div style={{ background: "rgba(15,15,20,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 12px", fontSize: 11 }}>
                  <div style={{ color: "rgba(255,255,255,0.5)", marginBottom: 3, fontWeight: 600 }}>{label}</div>
                  {payload.map((p, i) => (<div key={i} style={{ color: p.color }}>{p.name}: {p.value >= 0 ? "+" : ""}{p.value}%</div>))}
                </div>
              );
            }} />
            <Bar dataKey="BTC" name="BTC" fill="#F7931A" radius={[3, 3, 0, 0]} />
            <Bar dataKey="SOL" name="SOL" fill="#9945FF" radius={[3, 3, 0, 0]} />
            <Bar dataKey="equities" name="Equities" fill="#E2E2E2" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Catalyst Timeline */}
      <div style={cardStyle}>
        <div style={labelStyle}>CATALYST TIMELINE — MAR TO DEC 2026</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {CATALYST_TIMELINE.map((m, i) => (
            <div key={m.month} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < CATALYST_TIMELINE.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
              <div style={{ width: 44, flexShrink: 0, fontSize: 13, fontWeight: 700, fontFamily: "'DM Mono'", color: "#F7931A" }}>{m.month}</div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                {m.events.map((e, j) => (
                  <span key={j} style={{
                    display: "inline-block", fontSize: 11, padding: "4px 10px", borderRadius: 6,
                    background: e.includes("rate cut") || e.includes("liquidity") ? "rgba(0,200,5,0.08)" :
                      e.includes("worst") || e.includes("lull") ? "rgba(255,59,48,0.08)" : "rgba(255,255,255,0.04)",
                    color: e.includes("rate cut") || e.includes("liquidity") ? "#00C805" :
                      e.includes("worst") || e.includes("lull") ? "#FF3B30" : "rgba(255,255,255,0.6)",
                    border: "1px solid rgba(255,255,255,0.04)",
                  }}>{e}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How to extend */}
      <div style={cardStyle}>
        <div style={labelStyle}>🔧 EXTENDING THE MODEL</div>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: "0 0 10px" }}>
          This framework is modular. To add new variables:
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            { label: "New macro variable", example: "Add to MACRO_VARIABLES → { id, name, value, direction, impact, weight, detail, source }" },
            { label: "New asset variable", example: "Add to ASSET_VARIABLES[ticker] → { id, name, value, score (-10 to +10), detail }" },
            { label: "New asset entirely", example: "Add to ASSETS with prices { bull, base, bear } arrays + ASSET_VARIABLES entry" },
            { label: "Live data feeds", example: "Replace static values with API calls to CoinGecko, Yahoo Finance, or LiquidityFlow" },
            { label: "Custom weighting", example: "Make WEIGHT_CATEGORIES editable with sliders to adjust macro vs fundamentals" },
            { label: "Monte Carlo sim", example: "Add randomized paths using base prices ± volatility for probability distributions" },
          ].map((item, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)", borderRadius: 8, padding: "10px 14px" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#F7931A" }}>{item.label}</div>
              <div style={{ fontSize: 11, fontFamily: "'DM Mono'", color: "rgba(255,255,255,0.4)", marginTop: 3, lineHeight: 1.5 }}>{item.example}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
