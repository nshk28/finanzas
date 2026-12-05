(function () {
  const nifty = [[2004,2080],[2005,2836],[2006,3966],[2007,6139],[2008,2959],[2009,5201],[2010,6135],[2011,4624],[2012,5905],[2013,6304],[2014,8283],[2015,7946],[2016,8186],[2017,10531],[2018,10863],[2019,12168],[2020,13982],[2021,17354],[2022,18105],[2023,21731],[2024,23645]];
  const spx = [[2004,1212],[2005,1248],[2006,1418],[2007,1468],[2008,903],[2009,1115],[2010,1258],[2011,1258],[2012,1426],[2013,1848],[2014,2059],[2015,2044],[2016,2239],[2017,2674],[2018,2507],[2019,3231],[2020,3756],[2021,4766],[2022,3840],[2023,4770],[2024,5882]];
  const gold = [[2004,438],[2005,513],[2006,632],[2007,834],[2008,870],[2009,1088],[2010,1410],[2011,1531],[2012,1664],[2013,1202],[2014,1199],[2015,1060],[2016,1146],[2017,1303],[2018,1279],[2019,1517],[2020,1888],[2021,1806],[2022,1812],[2023,2062],[2024,2610]];
  const rebase = (s) => s.map(([x, y]) => [x, +(100 * y / s[0][1]).toFixed(1)]);
  // Nifty (finer points around crashes) for a drawdown chart
  const nf = [[2007.0,3966],[2007.5,4300],[2007.83,5900],[2008.02,6288],[2008.3,4900],[2008.5,4040],[2008.82,2524],[2008.99,2959],[2009.18,2620],[2009.5,4400],[2009.99,5201],[2010.85,6300],[2011.5,5600],[2011.99,4624],[2012.5,5280],[2012.99,5905],[2013.6,5400],[2013.99,6304],[2014.99,8283],[2015.2,8900],[2016.1,6970],[2016.99,8186],[2017.99,10531],[2018.7,11700],[2018.99,10863],[2019.99,12168],[2020.05,12360],[2020.22,7610],[2020.5,10300],[2020.99,13982],[2021.8,18400],[2022.45,15300],[2022.99,18105],[2023.99,21731],[2024.73,26216],[2024.99,23645]];
  let peak = 0; const dd = nf.map(([x, y]) => { peak = Math.max(peak, y); return [x, +(100 * (y / peak - 1)).toFixed(1)]; });

  FIN.modules.push({
    id: "charts", num: 9, phase: "III",
    title: "Reading Charts",
    summary: "Axes, scales, candlesticks, volume, trends and drawdowns — how to read any market graph.",
    lede: "Every crash, bubble and boom in this course is shown as a chart. Learning to read one properly — not just 'line goes up' — is the most transferable skill in finance.",
    time: "55 min", level: "Beginner → Intermediate",
    objectives: [
      "Read any price chart in five steps: title, axes, scale, period, context",
      "Interpret candlesticks, volume and moving averages",
      "Know when to use linear vs log scales, and why rebasing matters",
      "Measure drawdowns and recovery times — the true pain of a crash",
      "Recognise the limits and traps of technical analysis"
    ],
    body: `
<h2>The five-step chart habit</h2>
<ol class="steps">
  <li><strong>Read the title and units.</strong> Is it price, index points, % change, ₹ or $? Nominal or inflation-adjusted?</li>
  <li><strong>Check the vertical axis.</strong> Where does it start? A y-axis that starts at 95 instead of 0 makes a 2% move look like a cliff. Is it linear or log?</li>
  <li><strong>Check the time axis.</strong> One day, one year or a century? A crash that looks catastrophic on a one-month chart can be a blip on a 30-year chart.</li>
  <li><strong>Find the peaks and troughs.</strong> How far did it fall (drawdown) and how long until it recovered?</li>
  <li><strong>Add context.</strong> What was happening — rates, wars, policy, earnings? A chart shows <em>what</em>; your job is to understand <em>why</em>.</li>
</ol>

<h2>Line, bar and candlestick</h2>
<p>A <strong>line chart</strong> connects closing prices — clean, ideal for long periods. A <strong>candlestick chart</strong> packs four prices into each period: open, high, low and close (OHLC). Candlesticks were developed by Japanese rice traders in the 1700s (popularised by Munehisa Homma) and are now the default for traders.</p>
<figure class="chart" style="padding:24px">
  <div class="ch-head"><div><div class="ch-title">Anatomy of a candlestick</div><div class="ch-sub">One candle = one period (a minute, a day, a week)</div></div></div>
  <svg viewBox="0 0 720 260" class="plot">
    <g>
      <line x1="200" y1="30" x2="200" y2="230" stroke="#74c69d" stroke-width="1.5"/>
      <rect x="175" y="70" width="50" height="110" fill="#0b0b0c" stroke="#74c69d" stroke-width="1.5"/>
      <text x="200" y="252" text-anchor="middle" style="fill:#74c69d">Bullish (green): close &gt; open</text>
      <line x1="230" y1="30" x2="300" y2="30" stroke="#858279" stroke-dasharray="2 3"/><text x="305" y="34">High — the highest price traded</text>
      <line x1="230" y1="70" x2="300" y2="70" stroke="#858279" stroke-dasharray="2 3"/><text x="305" y="74">Close (top of green body)</text>
      <line x1="230" y1="180" x2="300" y2="180" stroke="#858279" stroke-dasharray="2 3"/><text x="305" y="184">Open (bottom of green body)</text>
      <line x1="230" y1="230" x2="300" y2="230" stroke="#858279" stroke-dasharray="2 3"/><text x="305" y="234">Low — the lowest price traded</text>
      <text x="120" y="130" text-anchor="end">Body</text><line x1="125" y1="126" x2="172" y2="126" stroke="#858279" stroke-dasharray="2 3"/>
      <text x="120" y="50" text-anchor="end">Upper wick</text><line x1="125" y1="46" x2="197" y2="46" stroke="#858279" stroke-dasharray="2 3"/>
    </g>
    <g>
      <line x1="600" y1="50" x2="600" y2="220" stroke="#e07a7a" stroke-width="1.5"/>
      <rect x="575" y="80" width="50" height="90" fill="#e07a7a" stroke="#e07a7a" stroke-width="1.5"/>
      <text x="600" y="252" text-anchor="middle" style="fill:#e07a7a">Bearish (red): close &lt; open</text>
      <text x="640" y="84">Open</text><text x="640" y="174">Close</text>
    </g>
  </svg>
  <figcaption><b>How to read it.</b> The thick body spans open to close; the thin wicks show the full range. A long lower wick means sellers pushed the price down but buyers fought it back up — often read as buying interest. A tiny body with long wicks (a "doji") signals indecision.</figcaption>
</figure>
<figure data-chart="candles"></figure>

<h3>Volume: the conviction behind a move</h3>
<p><strong>Volume</strong> is the number of shares traded in a period, shown as bars under the price. A breakout on heavy volume is more meaningful than one on light volume — it means many participants agreed. Crashes almost always show volume spikes as people rush for the exit.</p>

<h3>Moving averages</h3>
<p>A <strong>moving average</strong> (MA) smooths price by averaging the last N closes. The 50-day and 200-day MAs are watched by the whole market: price above a rising 200-day MA is broadly considered an uptrend. When the 50-day crosses above the 200-day it's called a <em>golden cross</em>; below, a <em>death cross</em>. These are descriptions of trends, not predictions.</p>

<h2>Linear vs log scale</h2>
<p>On a <strong>linear</strong> scale, each gridline is the same number of points apart (1,000, 2,000, 3,000…). On a <strong>log</strong> scale, each gridline is the same <em>percentage</em> apart (1,000, 2,000, 4,000…). For long periods or anything that compounds, <strong>always prefer log</strong> — otherwise recent moves look enormous and early history looks flat. Many charts in this course have a Linear/Log toggle; use it.</p>

<h2>Comparing assets: rebase to 100</h2>
<p>You can't compare the Nifty (23,000 points) with gold ($2,600) on the same axis. Instead, <strong>rebase</strong> both to 100 at the same starting date. Now each line shows growth of 100 units invested.</p>
<figure data-chart="rebased"></figure>

<h2>Drawdowns: the real measure of pain</h2>
<p>A <strong>drawdown</strong> is the fall from a previous peak, in percent. The <em>underwater chart</em> below shows how far the Nifty was below its prior high at each point. Zero means a new high.</p>
<figure data-chart="dd"></figure>
<div class="callout think"><h5>The asymmetry of losses</h5><p>Losses hurt more than equal gains help. A 50% fall needs a <strong>100% gain</strong> just to get back to even. A 75% fall needs a 300% gain. This is why avoiding big drawdowns matters so much — and why leverage is dangerous.</p></div>
<table>
  <thead><tr><th>Fall</th><th>Gain needed to recover</th></tr></thead>
  <tbody><tr><td>−10%</td><td>+11%</td></tr><tr><td>−25%</td><td>+33%</td></tr><tr><td>−50%</td><td>+100%</td></tr><tr><td>−75%</td><td>+300%</td></tr><tr><td>−90%</td><td>+900%</td></tr></tbody>
</table>

<h2>Technical analysis: concepts and caution</h2>
<dl class="def">
  <dt>Trend</dt><dd>A series of higher highs and higher lows (uptrend) or lower highs and lower lows (downtrend).</dd>
  <dt>Support</dt><dd>A price level where buying has repeatedly stopped declines — a "floor".</dd>
  <dt>Resistance</dt><dd>A level where selling has repeatedly capped rallies — a "ceiling". Once broken, it often becomes support.</dd>
  <dt>RSI</dt><dd>Relative Strength Index (0–100). Above 70 is called "overbought", below 30 "oversold". Momentum, not value.</dd>
  <dt>MACD</dt><dd>Difference between two moving averages; used to spot momentum shifts.</dd>
</dl>
<div class="callout warn"><h5>Be sceptical</h5><p>Humans see patterns everywhere, even in random data — try squinting at the candlestick chart above, which was generated by a random number generator. Technical signals can be useful for timing and risk management, but academic evidence that simple chart patterns beat the market after costs is weak. SEBI's 2023 study found ~9 in 10 individual F&O traders lost money.</p></div>
`,
    charts: {
      candles: { type: "candles", seed: 11, n: 70, title: "A candlestick chart with volume", subtitle: "Simulated daily data — hover any candle for its open/high/low/close",
        caption: "Green candles closed higher than they opened, red ones lower. The blue line is the 10-day moving average: notice how it lags turns in price but filters out the noise. Bars at the bottom are volume — taller bars on the big down days show selling pressure.",
        source: "Randomly generated for teaching; not a real stock." },
      rebased: { type: "line", xMode: "year", logToggle: true, height: 310,
        title: "Nifty 50 vs S&P 500 vs Gold, rebased to 100 (2004)", subtitle: "Each line = what 100 invested at end-2004 became (price only, own currency)",
        series: [{ name: "Nifty 50 (₹)", color: "#74c69d", data: rebase(nifty) }, { name: "S&P 500 ($)", color: "#86a8d8", data: rebase(spx) }, { name: "Gold ($/oz)", color: "#c9a96a", data: rebase(gold) }],
        caption: "All three start at 100. By 2024 the Nifty reached ~1,100 (11×), gold ~600, the S&P ~490 in their own currencies. But the rupee fell from ~₹45 to ~₹85 per dollar over this period, so in dollar terms the Nifty's lead shrinks a lot. Always ask: which currency, and are dividends included?",
        source: "Year-end index levels and LBMA gold, rounded. Excludes dividends." },
      dd: { type: "line", xMode: "year", ySuffix: "%", height: 260, yMax: 0, duration: 2400,
        title: "Nifty 50 'underwater' chart, 2007–2024", subtitle: "Percent below the previous all-time high",
        series: [{ name: "Drawdown", color: "#e07a7a", area: true, data: dd }],
        annotations: [{ x: 2008.82, label: "Oct 2008: −60%", dy: 20, dx: 60 }, { x: 2020.22, label: "Mar 2020: −38%", dy: 20, dx: -40 }],
        caption: "The line sits at 0% whenever the index makes a new high. The deeper the dip, the worse the fall from peak. The width of each dip shows how long investors waited to recover: after the January 2008 peak, the Nifty took until late 2010 to briefly reclaim it — and until 2014 to break out for good.",
        source: "Calculated from approximate monthly NSE closes." }
    },
    terms: [
      ["OHLC", "Open, High, Low, Close — the four prices summarising a period."],
      ["Candlestick", "A chart element showing OHLC as a body and wicks."],
      ["Volume", "Number of shares or contracts traded in a period."],
      ["Moving average", "Average of the last N closing prices, used to smooth trends."],
      ["Golden cross / death cross", "50-day MA crossing above / below the 200-day MA."],
      ["Log scale", "A scale where equal distances represent equal percentage changes."],
      ["Rebasing", "Indexing several series to a common start value (usually 100) for comparison."],
      ["Drawdown", "Percentage decline from a previous peak."],
      ["Support / resistance", "Price levels where buying / selling has historically halted moves."],
      ["RSI", "Relative Strength Index, a 0–100 momentum indicator."],
      ["Technical analysis", "Forecasting price moves using past price and volume data."]
    ],
    quiz: [
      { q: "A red candle's top of the body is ₹520 and bottom is ₹505. What were the open and close?", o: ["Open 505, close 520", "Open 520, close 505", "High 520, low 505", "Cannot tell"], a: 1, why: "Red means the close was below the open, so the body's top is the open (520) and the bottom is the close (505)." },
      { q: "A stock falls 50%. What gain does it need to return to its old price?", o: ["50%", "75%", "100%", "150%"], a: 2, why: "From 100 to 50 is −50%; from 50 back to 100 is +100%." },
      { q: "When comparing 30 years of index history, which scale is usually better?", o: ["Linear", "Logarithmic", "Inverted", "Any — they show the same thing"], a: 1, why: "Log scales show equal percentage moves as equal heights, making long periods comparable." },
      { q: "You want to compare gold and the Nifty since 2004 on one chart. The best approach is to:", o: ["Plot raw prices on the same axis", "Rebase both to 100 at 2004", "Plot only gold", "Use candlesticks"], a: 1, why: "Rebasing shows the growth of an equal starting amount, making very different price levels comparable." },
      { q: "A price breakout on very low volume is generally considered…", o: ["More reliable", "Less reliable", "A guaranteed buy signal", "Illegal"], a: 1, why: "Low volume means few participants backed the move, so it's more likely to fail." },
      { q: "An 'underwater' (drawdown) chart sits at 0% when…", o: ["The market is closed", "Price is at a new all-time high", "Price is at its lowest", "Volume is zero"], a: 1, why: "Drawdown measures distance below the previous peak; at a new peak, it's zero." }
    ],
    sources: [
      { type: "Website", title: "Zerodha Varsity — Technical Analysis", by: "Zerodha", url: "https://zerodha.com/varsity/module/technical-analysis/", note: "Candlestick patterns, support/resistance, indicators — explained clearly." },
      { type: "Book", title: "How Charts Lie", by: "Alberto Cairo", note: "How to spot misleading axes, scales and selective time windows." },
      { type: "Book", title: "Technical Analysis of the Financial Markets", by: "John J. Murphy", note: "The standard reference if you go deeper into technicals." },
      { type: "Book", title: "Japanese Candlestick Charting Techniques", by: "Steve Nison", note: "The book that introduced candlesticks to the West." },
      { type: "Tool", title: "TradingView", by: "Free charting platform", url: "https://www.tradingview.com/", note: "Practise: plot Nifty with a 200-day MA, toggle log scale, measure drawdowns." }
    ]
  });
})();
