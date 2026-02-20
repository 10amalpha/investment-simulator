export const MACRO_VARIABLES = [
  { id: "fed_rate", name: "Fed Funds Rate", value: "3.50–3.75%", direction: "falling", impact: "bullish", weight: 9, detail: "Held steady Jan 28. Two 25bp cuts priced for H2 (Jun + Sep) → 3.00–3.25% year-end. Lower rates = cheaper capital = risk-on.", source: "FOMC / CME FedWatch" },
  { id: "net_liq", name: "Net Liquidity", value: "$5,706B", direction: "rising", impact: "bullish", weight: 10, detail: "Fed balance sheet minus TGA minus RRP. Rising from late-2025 trough, projected $6,000–6,300B by Dec. Strongest single predictor of BTC & equity direction.", source: "Fed / Treasury" },
  { id: "m2", name: "US M2 Money Supply", value: "$22.41T", direction: "rising", impact: "bullish", weight: 8, detail: "All-time high, growing 4.6% YoY and accelerating. Global M2 ~$98.6T with most central banks easing. Historically M2 expansion leads risk asset rallies by 2–3 months.", source: "CEIC / Fed" },
  { id: "dxy", name: "Dollar Index (DXY)", value: "~97.8", direction: "falling", impact: "bullish", weight: 8, detail: "Down 8% YoY from 107.66. Projected 92–96 by Dec. Weakening dollar is one of the strongest tailwinds for both crypto and equities. Trump admin wants weaker USD.", source: "ICE / OneUpTrader" },
  { id: "rrp", name: "Reverse Repo (RRP)", value: "~$6B", direction: "depleted", impact: "neutral", weight: 5, detail: "Exhausted from $2.5T peak. No more liquidity buffer — every shock hits bank reserves directly. Already priced in but means Fed must act faster on future stress.", source: "NY Fed" },
  { id: "tga", name: "Treasury General Account", value: "Building", direction: "mixed", impact: "mixed", weight: 6, detail: "TGA builds from tax season (Mar–Apr = temporary drain), then draws down through summer spending = liquidity injection. Debt ceiling (~Nov) could force large TGA drawdown = bullish.", source: "Treasury" },
  { id: "tariffs", name: "Effective Tariff Rate", value: "13.5%", direction: "elevated", impact: "bearish", weight: 7, detail: "Highest since 1946. Supreme Court IEEPA ruling is a binary catalyst. Tariffs create stagflation risk (higher prices + slower growth). Key overhang for equities.", source: "J.P. Morgan" },
  { id: "inflation", name: "Core PCE Inflation", value: "~2.8%", direction: "falling slowly", impact: "mixed", weight: 7, detail: "Projected 2.1–2.6% by year-end. Must decline for rate cuts to materialize. Sticky services inflation is the main risk to the easing path.", source: "BEA / Fed" },
  { id: "unemployment", name: "Unemployment Rate", value: "~4.2%", direction: "rising", impact: "mixed", weight: 5, detail: "Projected toward 4.5% by year-end. Rising unemployment pressures the Fed to cut but also signals weaker consumer spending. Double-edged sword.", source: "BLS" },
  { id: "fed_chair", name: "Fed Chair Transition", value: "May 15", direction: "event", impact: "uncertain", weight: 6, detail: "Powell's term expires. Warsh nominated as successor. Transition creates institutional uncertainty. Market expects Warsh to be more hawkish but also more transparent.", source: "White House" },
];

export const ASSET_VARIABLES = {
  BTC: [
    { id: "halving_cycle", name: "Halving Cycle Position", value: "Month 10 of 18", score: 8, detail: "~10 months post April 2024 halving. Historical peaks occur 12–18 months post-halving (Apr–Oct 2026). Prior cycles: 684–8,200% halving-to-peak." },
    { id: "fear_greed", name: "Fear & Greed Index", value: "13 (Extreme Fear)", score: 9, detail: "Historically a contrarian buy signal. Readings below 20 have preceded 6-month avg returns of +60–80% across prior cycles." },
    { id: "mvrv", name: "MVRV Z-Score", value: "1.32", score: 7, detail: "Well below the >3.7 cycle top signal. Neutral-to-accumulation zone. Bottom signals trigger at <0.5." },
    { id: "etf_flows", name: "ETF Flow Regime", value: "Resuming inflows", score: 6, detail: "Back-to-back inflow days in Feb. ETF holders avg cost ~$84K (underwater). $56.5B cumulative inflows since launch. BlackRock IBIT holds ~805K BTC." },
    { id: "exchange_reserves", name: "Exchange Reserves", value: "Declining", score: 7, detail: "Continues multi-year downtrend. Less supply on exchanges = tighter sell pressure. Stablecoin supply $270–300B = massive sidelined capital." },
    { id: "supply_shock", name: "20M BTC Milestone", value: "March 2026", score: 5, detail: "Powerful scarcity narrative. Only 1.04M BTC left to mine over next ~114 years. Combined with ETF demand absorbing 10x daily miner supply." },
    { id: "regulation", name: "Regulatory Clarity", value: "71% odds (CLARITY Act)", score: 7, detail: "Polymarket gives 71% probability of comprehensive crypto legislation in 2026. GENIUS Act stablecoin rules deadline Jul 18. Pro-crypto SEC admin." },
    { id: "mt_gox", name: "Mt. Gox Overhang", value: "Oct 31 deadline", score: -3, detail: "~34,700 BTC remaining to distribute. Final deadline Oct 31. Potential sell pressure but much already distributed. Market has partially priced in." },
  ],
  SOL: [
    { id: "beta", name: "BTC Beta", value: "~2x", score: 7, detail: "SOL moves roughly 2x BTC in both directions. If BTC recovers to $100K+, SOL could reach $150–250. If BTC tests $50K, SOL revisits $40–60." },
    { id: "dex_volume", name: "DEX Volume Dominance", value: "$117B cumulative", score: 8, detail: "Surpassed Ethereum in 2026. 160M daily transactions (record). 2.9M daily active addresses. Organic growth masked by price decline." },
    { id: "firedancer", name: "Firedancer Upgrade", value: "21% staked SOL", score: 7, detail: "Jump Crypto's validator client live on mainnet. Theoretical 1M+ TPS. Alpenglow expected early 2026 — reduces finality from 12s to ~150ms." },
    { id: "tvl_sol", name: "TVL in SOL Terms", value: "138M SOL (near ATH)", score: 6, detail: "TVL in SOL terms near all-time highs despite 72% price decline. Shows genuine ecosystem growth independent of price speculation." },
    { id: "etf_sol", name: "Spot SOL ETFs", value: ">$1B AUM", score: 7, detail: "Launched late 2025 with staking enabled (ETH ETFs lacked this). JPMorgan projected $1.5B first-year inflows." },
    { id: "ftx_unlock", name: "FTX Estate Overhang", value: "~5M SOL remaining", score: -2, detail: "41M locked SOL largely liquidated across three auctions. Only ~5M remaining with small monthly unlocks (12.7K Apr, 73.7K May)." },
    { id: "simd_0411", name: "SIMD-0411 Disinflation", value: "Proposed", score: 5, detail: "Would double emission reduction rate, cutting ~22.3M SOL ($2.9B) issuance over 6 years. Supply tightening narrative if approved." },
  ],
  PLTR: [
    { id: "rev_growth", name: "Revenue Growth", value: "+70% YoY (Q4)", score: 9, detail: "10th consecutive quarter of acceleration. FY2026 guidance: $7.18–7.20B (+61%). US commercial +137% YoY. Rule of 40 score: 127%." },
    { id: "aip_adoption", name: "AIP Platform Adoption", value: "954 customers", score: 8, detail: "Up 34% YoY. Total contract value closed in Q4: $4.26B (+138%). Net dollar retention: 139%. AIP driving enterprise AI transformation." },
    { id: "govt_contracts", name: "Government Contracts", value: "$10B+ pipeline", score: 8, detail: "US Army $10B enterprise deal. Navy $448M ShipOS. Maven >$1B. DISA IL5/IL6 authorized. Govt FY-end (Sep 30) = contract surge." },
    { id: "valuation_risk", name: "Valuation Multiple", value: "~100–120x fwd P/E", score: -8, detail: "Most expensive large-cap in S&P 500. 74x trailing sales. Even on $1.12 EPS, forward P/E is 100–120x vs NVDA at 39x. Multiple compression is primary risk." },
    { id: "insider_selling", name: "Insider Selling", value: "$2.2B over 3 years", score: -5, detail: "Karp sold $2.2B. Zero insider purchases since Nov 2025. Michael Burry has a short position with H&S pattern identified." },
    { id: "cash_position", name: "Balance Sheet", value: "$7.18B cash", score: 5, detail: "Only $229M debt. Massive cash position enables M&A, buybacks, and weathering any downturn. Adjusted operating margin: 57%." },
  ],
  TSLA: [
    { id: "robotaxi", name: "Robotaxi Operations", value: "Live in Austin", score: 8, detail: "~31 vehicles, 250K+ miles. Expanding to 7 new cities in H1 2026. FSD v14 praised as passing 'physical Turing test'. Key valuation catalyst." },
    { id: "cybercab", name: "Cybercab Production", value: "April 2026 start", score: 7, detail: "Production begins at Giga Texas. First deliveries expected June 2026. Musk warned early production will be 'agonizingly slow'." },
    { id: "optimus", name: "Optimus Robot", value: "Gen 3 mass production", score: 6, detail: "1,000+ operating in Tesla factories. First external sales targeted late 2026 at $100–150K. Long-term target $20–30K at scale." },
    { id: "energy", name: "Energy Storage", value: "46.7 GWh deployed", score: 6, detail: "+49% YoY. Revenue $12.8B (+27%). Gross margins significantly exceeding automotive. Becoming meaningful revenue diversifier." },
    { id: "brand_damage", name: "Brand Damage", value: "-36% brand value", score: -7, detail: "Europe sales -39% (2025), Jan 2026 -44–50% YoY. Musk political activities caused severe backlash. BYD overtook as #1 BEV seller." },
    { id: "deliveries", name: "Delivery Trajectory", value: "1.636M (-8.6% YoY)", score: -5, detail: "First annual decline ever. First revenue decline in FY2025 ($94.8B, -3%). 2026E: ~1.8M deliveries. Automotive gross margins: 17.9% (recovering)." },
    { id: "valuation_tsla", name: "Valuation", value: "~185–210x fwd P/E", score: -6, detail: "Priced for robotaxi/AI transformation, not car company. JPM target $145 (sell) vs ARK $2,600 (long-term). Widest analyst dispersion of any major stock." },
  ],
  HOOD: [
    { id: "crypto_beta", name: "Crypto Revenue Beta", value: "~1:1 with BTC", score: 7, detail: "When BTC fell 47%, HOOD fell 50%. Crypto was 17% of Q4 revenue ($221M, -38% YoY). Recovery in crypto = disproportionate HOOD upside." },
    { id: "prediction_mkts", name: "Prediction Markets", value: "12B+ contracts", score: 8, detail: "Fastest-growing product ever. ~$300M+ annualized revenue. JV with Susquehanna for CFTC exchange. FIFA World Cup (Jun–Jul) + midterms (Nov) = massive catalysts." },
    { id: "diversification", name: "Revenue Diversification", value: "83% non-crypto", score: 7, detail: "Gold card 600K customers / $10B+ spend. Strategies advisory $1.3B AUM. Banking 25K+ accounts. Net interest $411M Q4 (+39%). Floor under the stock." },
    { id: "gold_subs", name: "Gold Subscribers", value: "4.2M (+58%)", score: 7, detail: "High-margin recurring revenue. Credit card, advisory, and banking all drive Gold adoption. Target: 6M+ by year-end." },
    { id: "platform_assets", name: "Platform Assets", value: "$324B (+68%)", score: 6, detail: "Net deposits $68.1B (35% growth rate — industry leading). Asset gathering momentum indicates deepening customer relationships." },
    { id: "intl_expansion", name: "International", value: "EU/UK + Indonesia", score: 5, detail: "Full EU/EEA launch with MiCA compliance. UK growing. Indonesian acquisition. Bitstamp doubled institutional crypto volumes." },
    { id: "crypto_vol_risk", name: "Crypto Volume Risk", value: "High correlation", score: -5, detail: "If crypto bear market extends, trading volumes collapse further. Q4 crypto revenue already -38% YoY. Revenue growth decelerated to +52%." },
  ]
};

export const SEASONALITY_DATA = [
  { month: "Mar", BTC: 3, SOL: 5, equities: 1 },
  { month: "Apr", BTC: 29, SOL: 35, equities: 2 },
  { month: "May", BTC: 19, SOL: 22, equities: -1 },
  { month: "Jun", BTC: 11, SOL: 15, equities: 1 },
  { month: "Jul", BTC: 7, SOL: 10, equities: 2 },
  { month: "Aug", BTC: -2, SOL: -5, equities: -1 },
  { month: "Sep", BTC: -10, SOL: -12, equities: -2 },
  { month: "Oct", BTC: 16, SOL: 20, equities: 3 },
  { month: "Nov", BTC: 21, SOL: 28, equities: 2 },
  { month: "Dec", BTC: 7, SOL: 8, equities: 1 },
];

export const CATALYST_TIMELINE = [
  { month: "Mar", events: ["20M BTC mined milestone", "GENIUS Act rules progress", "Tax season TGA build begins"] },
  { month: "Apr", events: ["1-year halving anniversary", "Cybercab production starts", "TSLA Q1 earnings (~Apr 28)", "Historically best BTC month (+29%)"] },
  { month: "May", events: ["Powell term expires (May 15)", "PLTR Q1 earnings (May 11)", "HOOD Q1 earnings (May 13)", "CLARITY Act legislative push"] },
  { month: "Jun", events: ["First Fed rate cut likely", "FIFA World Cup begins", "Cybercab first deliveries", "CME SOL futures 24/7"] },
  { month: "Jul", events: ["GENIUS Act rules deadline (Jul 18)", "FIFA World Cup finals", "TSLA & PLTR Q2 earnings", "TGA drawdown injects liquidity"] },
  { month: "Aug", events: ["Second liquidity improvement wave", "CFTC crypto sprint completion", "HOOD Q2 earnings", "Summer trading lull"] },
  { month: "Sep", events: ["Second rate cut likely", "Govt fiscal year-end (contract surge)", "Historically worst BTC month", "PLTR govt contract wave"] },
  { month: "Oct", events: ["'Uptober' seasonality", "Mt. Gox final deadline (Oct 31)", "Q3 earnings season", "Midterm election buildup"] },
  { month: "Nov", events: ["US Midterm elections", "HOOD prediction markets peak", "Historically strong BTC month (+21%)", "PLTR Q3 earnings"] },
  { month: "Dec", events: ["Rate cuts fully priced", "Year-end positioning", "Tax-loss selling", "Net liquidity near $6T+ target"] },
];

export const WEIGHT_CATEGORIES = [
  { name: "Macro Liquidity", weight: 40, color: "#F7931A", desc: "Net liquidity, M2, DXY, Fed rate path" },
  { name: "Technicals", weight: 20, color: "#9945FF", desc: "RSI, moving averages, support/resistance, patterns" },
  { name: "On-Chain / Fundamentals", weight: 25, color: "#00C805", desc: "MVRV, ETF flows, revenue growth, margins" },
  { name: "Catalysts & Seasonality", weight: 15, color: "#CC0000", desc: "Halving cycle, product launches, regulation" },
];
