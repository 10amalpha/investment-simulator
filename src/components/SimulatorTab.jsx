import { useState, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  Area, AreaChart, CartesianGrid,
} from "recharts";
import { ASSETS, MONTHS } from "../data/assets";
import { fmt, fmtPrice, pct } from "../utils/format";
import { cardStyle, labelStyle } from "../utils/styles";

export default function SimulatorTab({ amount, setAmount, scenario, setScenario }) {
  const inputAmount = Math.max(0, Number(amount) || 0);
  const [selectedAsset, setSelectedAsset] = useState(null);

  const assetData = useMemo(() => {
    return Object.entries(ASSETS).map(([key, asset]) => {
      const prices = asset.prices[scenario];
      const shares = inputAmount / asset.current;
      const monthly = prices.map((p, i) => ({
        month: MONTHS[i], price: p, value: shares * p,
        returnPct: ((p - asset.current) / asset.current) * 100,
        returnAbs: shares * p - inputAmount,
      }));
      const final = monthly[monthly.length - 1];
      return { key, ...asset, shares, monthly, finalValue: final.value, finalReturn: final.returnPct, finalReturnAbs: final.returnAbs };
    });
  }, [inputAmount, scenario]);

  const portfolioData = useMemo(() => {
    const total5 = inputAmount * 5;
    return MONTHS.map((m, i) => {
      const row = { month: m };
      let t = 0;
      Object.entries(ASSETS).forEach(([k, a]) => {
        const v = (inputAmount / a.current) * a.prices[scenario][i];
        row[k] = v;
        t += v;
      });
      row.total = t;
      row.returnPct = total5 > 0 ? ((t - total5) / total5) * 100 : 0;
      return row;
    });
  }, [inputAmount, scenario]);

  const totalInvested = inputAmount * 5;
  const finalP = portfolioData[portfolioData.length - 1];
  const sorted = [...assetData].sort((a, b) => b.finalReturn - a.finalReturn);

  const ChartTip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: "rgba(15,15,20,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 14px", fontSize: 12, backdropFilter: "blur(12px)" }}>
        <div style={{ color: "rgba(255,255,255,0.5)", marginBottom: 4, fontWeight: 600 }}>{label} 2026</div>
        {payload.map((p, i) => (
          <div key={i} style={{ color: p.color, display: "flex", justifyContent: "space-between", gap: 16 }}>
            <span>{p.name}</span><span style={{ fontWeight: 600 }}>{fmt(p.value)}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      {/* Controls */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        <div style={{ flex: "1 1 200px", ...cardStyle, marginBottom: 0 }}>
          <div style={labelStyle}>AMOUNT PER ASSET</div>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span style={{ fontSize: 22, fontWeight: 300, color: "rgba(255,255,255,0.4)" }}>$</span>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
              style={{ background: "transparent", border: "none", outline: "none", color: "#fff", fontSize: 22, fontWeight: 500, fontFamily: "'DM Mono', monospace", width: "100%" }} />
          </div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4 }}>Total: {fmt(totalInvested)}</div>
        </div>
        <div style={{ flex: "1 1 300px", ...cardStyle, marginBottom: 0 }}>
          <div style={labelStyle}>SCENARIO</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[
              { id: "bull", l: "Bull", e: "🟢", d: "Liquidity surge + catalysts" },
              { id: "base", l: "Base", e: "🟡", d: "Gradual H2 recovery" },
              { id: "bear", l: "Bear", e: "🔴", d: "Macro deterioration" },
            ].map(s => (
              <button key={s.id} onClick={() => setScenario(s.id)} style={{
                flex: 1, background: scenario === s.id ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.02)",
                border: scenario === s.id ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(255,255,255,0.06)",
                borderRadius: 8, padding: "8px 10px", cursor: "pointer", textAlign: "left", transition: "all 0.2s",
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: scenario === s.id ? "#fff" : "rgba(255,255,255,0.5)" }}>{s.e} {s.l}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{s.d}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio summary */}
      <div style={{ ...cardStyle, background: "linear-gradient(135deg, rgba(247,147,26,0.06), rgba(153,69,255,0.06))", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <div style={labelStyle}>EQUAL-WEIGHT PORTFOLIO (DEC 2026)</div>
          <div style={{ fontSize: 32, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{fmt(finalP.total)}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={labelStyle}>TOTAL RETURN</div>
          <div style={{ fontSize: 32, fontWeight: 600, fontFamily: "'DM Mono', monospace", color: finalP.returnPct >= 0 ? "#00C805" : "#FF3B30" }}>{pct(finalP.returnPct)}</div>
          <div style={{ fontSize: 13, fontFamily: "'DM Mono', monospace", color: finalP.total - totalInvested >= 0 ? "rgba(0,200,5,0.6)" : "rgba(255,59,48,0.6)" }}>
            {finalP.total - totalInvested >= 0 ? "+" : ""}{fmt(finalP.total - totalInvested)}
          </div>
        </div>
      </div>

      {/* Portfolio chart */}
      <div style={{ ...cardStyle, padding: "16px 8px 8px 0" }}>
        <div style={{ ...labelStyle, marginLeft: 20 }}>PORTFOLIO VALUE OVER TIME</div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={portfolioData} margin={{ top: 4, right: 16, bottom: 0, left: 8 }}>
            <defs>
              {Object.entries(ASSETS).map(([k, a]) => (
                <linearGradient key={k} id={`g-${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={a.chartColor || a.color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={a.chartColor || a.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmt} width={60} />
            <Tooltip content={<ChartTip />} />
            {Object.entries(ASSETS).map(([k, a]) => (
              <Area key={k} type="monotone" dataKey={k} name={a.ticker} stroke={a.chartColor || a.color} fill={`url(#g-${k})`} strokeWidth={1.5} dot={false} stackId="1" />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Asset cards */}
      <div style={labelStyle}>ASSETS — RANKED BY {scenario.toUpperCase()} RETURN</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {sorted.map((asset, rank) => {
          const isOpen = selectedAsset === asset.key;
          return (
            <div key={asset.key} style={{
              ...cardStyle, marginBottom: 0, padding: 0,
              background: isOpen ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${isOpen ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.06)"}`,
            }}>
              <div onClick={() => setSelectedAsset(isOpen ? null : asset.key)} style={{ padding: "14px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8,
                  background: asset.chartColor ? "rgba(255,255,255,0.12)" : `${asset.color}20`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 700, fontFamily: "'DM Mono'",
                  color: asset.chartColor || asset.color, flexShrink: 0,
                }}>#{rank + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 600 }}>{asset.ticker}</span>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{asset.name}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono'", marginTop: 2 }}>
                    {asset.shares.toFixed(asset.current >= 100 ? 2 : 4)} units @ {fmtPrice(asset.current)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 600, fontFamily: "'DM Mono'" }}>{fmt(asset.finalValue)}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "'DM Mono'", color: asset.finalReturn >= 0 ? "#00C805" : "#FF3B30" }}>
                    {pct(asset.finalReturn)}
                    <span style={{ fontSize: 11, fontWeight: 400, marginLeft: 4, opacity: 0.5 }}>
                      ({asset.finalReturnAbs >= 0 ? "+" : ""}{fmt(asset.finalReturnAbs)})
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", flexShrink: 0 }}>▼</div>
              </div>

              {isOpen && (
                <div style={{ padding: "0 18px 16px" }}>
                  <ResponsiveContainer width="100%" height={130}>
                    <LineChart data={asset.monthly} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                      <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={fmt} width={52} />
                      <Tooltip content={({ active, payload, label }) => {
                        if (!active || !payload?.length) return null;
                        const d = payload[0].payload;
                        return (
                          <div style={{ background: "rgba(15,15,20,0.96)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 12px", fontSize: 11 }}>
                            <div style={{ color: "rgba(255,255,255,0.5)", marginBottom: 3 }}>{label} 2026</div>
                            <div style={{ color: "#fff", fontWeight: 600 }}>Price: {fmtPrice(d.price)}</div>
                            <div style={{ color: "#fff" }}>Value: {fmt(d.value)}</div>
                            <div style={{ color: d.returnPct >= 0 ? "#00C805" : "#FF3B30", fontWeight: 600 }}>Return: {pct(d.returnPct)}</div>
                          </div>
                        );
                      }} />
                      <Line type="monotone" dataKey="value" stroke={asset.chartColor || asset.color} strokeWidth={2} dot={{ r: 3, fill: asset.chartColor || asset.color, stroke: "none" }} />
                    </LineChart>
                  </ResponsiveContainer>

                  {/* Monthly grid */}
                  <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(75px, 1fr))", gap: 4 }}>
                    {asset.monthly.map((m, i) => (
                      <div key={i} style={{ background: i === 0 ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)", borderRadius: 6, padding: "6px 8px", textAlign: "center" }}>
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono'" }}>{m.month}</div>
                        <div style={{ fontSize: 11, fontWeight: 600, fontFamily: "'DM Mono'", marginTop: 2 }}>{fmtPrice(m.price)}</div>
                        <div style={{ fontSize: 10, fontFamily: "'DM Mono'", color: m.returnPct >= 0 ? "#00C805" : "#FF3B30", marginTop: 1 }}>{pct(m.returnPct)}</div>
                      </div>
                    ))}
                  </div>

                  {/* Scenario comparison */}
                  <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    {["bear", "base", "bull"].map(sc => {
                      const ps = ASSETS[asset.key].prices[sc];
                      const fp = ps[ps.length - 1];
                      const r = ((fp - asset.current) / asset.current) * 100;
                      const v = (inputAmount / asset.current) * fp;
                      return (
                        <div key={sc} style={{
                          flex: 1, background: sc === scenario ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                          border: sc === scenario ? "1px solid rgba(255,255,255,0.15)" : "1px solid rgba(255,255,255,0.04)",
                          borderRadius: 8, padding: "8px 10px", textAlign: "center",
                        }}>
                          <div style={{ fontSize: 9, letterSpacing: 1, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", fontFamily: "'DM Mono'" }}>
                            {sc === "bear" ? "🔴" : sc === "base" ? "🟡" : "🟢"} {sc}
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "'DM Mono'", marginTop: 3 }}>{fmtPrice(fp)}</div>
                          <div style={{ fontSize: 11, fontFamily: "'DM Mono'", color: r >= 0 ? "#00C805" : "#FF3B30", fontWeight: 600 }}>{pct(r)}</div>
                          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono'" }}>→ {fmt(v)}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <div style={{ marginTop: 20, padding: "12px 16px", background: "rgba(255,179,0,0.04)", border: "1px solid rgba(255,179,0,0.1)", borderRadius: 8, fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>
        <strong style={{ color: "rgba(255,179,0,0.6)" }}>⚠ DISCLAIMER:</strong> Speculative estimates based on technical analysis, macro liquidity modeling, and historical patterns. Not financial advice. All investments carry risk of total loss.
      </div>
    </>
  );
}
