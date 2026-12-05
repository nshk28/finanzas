FIN.modules.push({
  id: "us", num: 12, phase: "IV",
  title: "The US Market",
  summary: "Wall Street's exchanges, indices, sectors, the Fed, Treasuries and the dollar — the engine of global finance.",
  lede: "The US stock market is the largest, deepest and most watched in the world. Understanding what it's made of — and why it's so dominant — is understanding the centre of gravity of global finance.",
  time: "50 min", level: "Beginner → Intermediate",
  objectives: [
    "Name the US exchanges and the four indices that matter",
    "Understand the sector composition of the S&P 500 and the rise of mega-cap tech",
    "Explain the role of the Fed, Treasuries and the dollar",
    "Know the key US data releases and how Indians can invest in the US"
  ],
  body: `
<h2>The venues</h2>
<div class="grid-2">
  <div class="card"><span class="tag">Since 1792</span><h4>New York Stock Exchange (NYSE)</h4><p>The world's largest exchange by market value. Home to JPMorgan, Walmart, Berkshire Hathaway, Visa. Its trading floor on Wall Street is iconic.</p></div>
  <div class="card"><span class="tag">Since 1971</span><h4>Nasdaq</h4><p>The first electronic exchange; home to most big tech — Apple, Microsoft, Nvidia, Amazon, Alphabet, Meta, Tesla.</p></div>
</div>
<p>Regular trading runs 9:30 a.m. to 4:00 p.m. New York time (about 7:00 p.m. to 1:30 a.m. IST in the American summer, 8:00 p.m. to 2:30 a.m. in winter), with pre-market and after-hours sessions. The regulator is the <strong>SEC</strong> (Securities and Exchange Commission), created after the 1929 crash.</p>

<h2>The four indices to know</h2>
<table>
  <thead><tr><th>Index</th><th>Contents</th><th>Weighting</th><th>Use it for</th></tr></thead>
  <tbody>
    <tr><td>S&P 500</td><td>~500 large US companies (~80% of US market value)</td><td>Market cap</td><td>"The market." The global benchmark.</td></tr>
    <tr><td>Dow Jones Industrial Average</td><td>30 blue-chip companies; started 1896</td><td>Price-weighted (odd but historic)</td><td>Long historical comparisons, headlines</td></tr>
    <tr><td>Nasdaq Composite / Nasdaq-100</td><td>All Nasdaq stocks / the 100 largest non-financial ones</td><td>Market cap</td><td>Technology and growth sentiment</td></tr>
    <tr><td>Russell 2000</td><td>2,000 small US companies</td><td>Market cap</td><td>The domestic US economy and small caps</td></tr>
  </tbody>
</table>
<p>Also watch the <strong>VIX</strong> — the "fear index" — which measures expected S&P 500 volatility from option prices. Below ~15 means calm; above ~30 means fear. India has its own: <strong>India VIX</strong>.</p>

<h2>What the S&P 500 is made of</h2>
<figure data-chart="sectors"></figure>
<p>Technology dominates, and a handful of giants dominate technology. The so-called <strong>"Magnificent Seven"</strong> — Apple, Microsoft, Nvidia, Alphabet (Google), Amazon, Meta and Tesla — have together made up roughly a third of the S&P 500's value. Nvidia, riding demand for AI chips, became one of the world's most valuable companies in 2024. That concentration is both a strength (these are extraordinary businesses) and a risk (the index depends heavily on a few names — echoes of 2000, Module 13).</p>
<figure data-chart="spx"></figure>

<h2>Why the US market dominates</h2>
<ol class="steps">
  <li><strong>World-leading companies.</strong> Most global tech, pharma and consumer platforms are American and earn revenue worldwide.</li>
  <li><strong>Deep capital markets.</strong> Huge pension funds, endowments and retail investors; strong legal protections for shareholders.</li>
  <li><strong>The dollar.</strong> As the reserve currency, the dollar gives the US cheap borrowing and draws global savings into US assets.</li>
  <li><strong>Venture capital and innovation.</strong> Silicon Valley's VC ecosystem turns startups into public giants (Module 15).</li>
  <li><strong>Shareholder culture.</strong> Heavy use of buybacks and a focus on returns on capital.</li>
</ol>

<h2>The Fed, Treasuries and the dollar</h2>
<p>The <strong>Federal Reserve</strong> has a "dual mandate": maximum employment and stable prices (2% inflation). Its rate committee, the <strong>FOMC</strong>, meets eight times a year; its decisions and the chair's press conference move every market on earth.</p>
<p><strong>US Treasuries</strong> — bonds issued by the US government — are treated as the world's "risk-free" asset. The <strong>10-year Treasury yield</strong> is perhaps the most important number in finance: it is the base rate against which stocks, mortgages and emerging-market assets are priced. When it rises fast, valuations everywhere come under pressure.</p>
<div class="callout think"><h5>The yield curve</h5><p>Normally, long-term bonds yield more than short-term ones (you want extra for lending longer). When short rates exceed long rates, the curve is <strong>inverted</strong> — historically a reliable recession warning in the US. It inverted in 2022 and stayed inverted for a record stretch.</p></div>

<h2>The US data calendar</h2>
<table>
  <thead><tr><th>Release</th><th>When</th><th>Why markets care</th></tr></thead>
  <tbody>
    <tr><td>Non-farm payrolls (jobs report)</td><td>First Friday of the month</td><td>Labour-market strength → Fed's next move</td></tr>
    <tr><td>CPI inflation</td><td>Mid-month</td><td>The key input for rate decisions</td></tr>
    <tr><td>FOMC decision</td><td>8 times a year</td><td>Rates and forward guidance</td></tr>
    <tr><td>GDP</td><td>Quarterly (with revisions)</td><td>Growth, recession risk</td></tr>
    <tr><td>Earnings season</td><td>Weeks after each quarter ends</td><td>Big-tech results move the whole index</td></tr>
  </tbody>
</table>

<h2>Investing in the US from India</h2>
<ul>
  <li><strong>Indian mutual funds / FoFs</strong> that invest in US indices (Nasdaq-100, S&P 500) — simplest, but subject to RBI/SEBI overseas investment limits that have at times paused new inflows.</li>
  <li><strong>International ETFs listed in India</strong> (e.g. Nasdaq-100 ETFs on NSE) — may trade at a premium to their true value when limits bind.</li>
  <li><strong>Direct US brokerage accounts</strong> under the RBI's <strong>Liberalised Remittance Scheme (LRS)</strong>, up to $250,000 per person per year; TCS (tax collected at source) applies above a threshold.</li>
</ul>
<p>Remember the currency effect: if the rupee weakens against the dollar, your US investments gain in rupee terms even if US prices don't move. Taxation of foreign assets differs from Indian equity — check current rules before investing.</p>
`,
  charts: {
    sectors: { type: "bars", title: "S&P 500 by sector", subtitle: "Approximate weight in the index, % (2025)", suffix: "%", labelWidth: 200,
      items: [["Information Technology", 33, "#86a8d8"], ["Financials", 13], ["Communication Services", 10], ["Consumer Discretionary", 10], ["Health Care", 9], ["Industrials", 8], ["Consumer Staples", 5], ["Energy", 3], ["Utilities", 2.4], ["Real Estate", 2], ["Materials", 1.8]],
      caption: "Each bar shows how much of the index's value sits in a sector. Tech alone is about a third — and Alphabet, Meta (Communication Services) and Amazon, Tesla (Consumer Discretionary) push the true 'tech' share even higher. Compare with the Nifty, where financial services are the largest sector at roughly a third.",
      source: "Approximate GICS sector weights; they shift continuously with prices." },
    spx: { type: "line", xMode: "year", logToggle: true, log: true, height: 320,
      title: "S&P 500, 1950–2024 (year-end)", subtitle: "Seventy-five years of the world's benchmark index — on a log scale",
      series: [{ name: "S&P 500", area: true, color: "#86a8d8", data: [[1950,20],[1955,45],[1960,58],[1965,92],[1968,104],[1970,92],[1972,118],[1973,97],[1974,69],[1976,107],[1980,136],[1982,141],[1985,211],[1987,247],[1990,330],[1994,459],[1995,616],[1997,970],[1999,1469],[2000,1320],[2001,1148],[2002,880],[2003,1112],[2006,1418],[2007,1468],[2008,903],[2009,1115],[2012,1426],[2013,1848],[2016,2239],[2018,2507],[2019,3231],[2020,3756],[2021,4766],[2022,3840],[2023,4770],[2024,5882]] }],
      annotations: [{ x: 1974, label: "1973–74 oil shock bear market", dy: 34, dx: 30 }, { x: 2002, label: "Dot-com bust", dy: 30, dx: 0 }, { x: 2008, label: "Global financial crisis", dy: 40, dx: 20 }],
      caption: "On a log scale, the long-run path looks like a fairly steady climb of roughly 7–8% a year in price (about 10% with dividends), interrupted by bear markets. On the linear scale, everything before 1995 is squashed into the floor — a good example of why log scales matter for long histories.",
      source: "S&P Dow Jones Indices, year-end levels, rounded; selected years." }
  },
  terms: [
    ["NYSE", "New York Stock Exchange, the world's largest exchange by market capitalisation."],
    ["Nasdaq", "Electronic US exchange home to most large technology firms."],
    ["S&P 500", "Index of ~500 large US companies; the global equity benchmark."],
    ["Dow Jones", "Price-weighted index of 30 large US companies."],
    ["Russell 2000", "Index of 2,000 small-cap US companies."],
    ["VIX", "Volatility index derived from S&P 500 options; the 'fear gauge'."],
    ["Magnificent Seven", "Apple, Microsoft, Nvidia, Alphabet, Amazon, Meta, Tesla."],
    ["FOMC", "Federal Open Market Committee, which sets US interest-rate policy."],
    ["Treasury yield", "The return on US government bonds; the 10-year yield is a global benchmark."],
    ["Yield curve", "Plot of bond yields across maturities; inversion often precedes recessions."],
    ["Non-farm payrolls", "Monthly US jobs data, released on the first Friday."],
    ["SEC", "US Securities and Exchange Commission, the market regulator."],
    ["LRS", "RBI's Liberalised Remittance Scheme allowing residents to send up to $250,000 abroad yearly."]
  ],
  quiz: [
    { q: "Which index is generally treated as 'the US stock market'?", o: ["Dow Jones", "Russell 2000", "S&P 500", "VIX"], a: 2, why: "The S&P 500 covers about 80% of US market value and is the standard benchmark." },
    { q: "The VIX jumps from 13 to 38. What does this tell you?", o: ["Markets are calm", "Investors expect much higher volatility — fear is high", "Interest rates have risen", "Tech stocks are up"], a: 1, why: "VIX measures expected volatility from option prices; spikes accompany sell-offs." },
    { q: "Which is the largest sector in the S&P 500?", o: ["Energy", "Financials", "Information Technology", "Utilities"], a: 2, why: "Information Technology is about a third of the index." },
    { q: "An inverted US yield curve has historically signalled:", o: ["A coming boom", "Higher inflation", "Elevated recession risk", "A stronger rupee"], a: 2, why: "When short rates exceed long rates, it has often preceded US recessions." },
    { q: "Under the LRS, an Indian resident can remit up to how much abroad per year?", o: ["$25,000", "$100,000", "$250,000", "Unlimited"], a: 2, why: "The Liberalised Remittance Scheme limit is $250,000 per person per financial year." },
    { q: "Why does the US 10-year Treasury yield matter to Indian investors?", o: ["It sets India's GST", "It's the global risk-free benchmark — when it rises, money tends to flow out of emerging markets", "It decides the Sensex composition", "It doesn't"], a: 1, why: "Higher risk-free US returns reduce the appeal of riskier assets abroad, including Indian stocks." }
  ],
  sources: [
    { type: "Book", title: "A Random Walk Down Wall Street", by: "Burton Malkiel", note: "The US market's history and the case for indexing." },
    { type: "Book", title: "Stocks for the Long Run", by: "Jeremy Siegel", note: "Two centuries of US stock returns vs bonds, gold and cash." },
    { type: "Book", title: "The Man Who Solved the Market", by: "Gregory Zuckerman", note: "Renaissance Technologies and the rise of quant on Wall Street." },
    { type: "Website", title: "Federal Reserve — FOMC calendar & statements", by: "Board of Governors of the Federal Reserve System", url: "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm", note: "Read one statement; compare with an RBI MPC statement." },
    { type: "Data", title: "FRED — 10-Year Treasury & yield curve", by: "St. Louis Fed", url: "https://fred.stlouisfed.org/series/T10Y2Y", note: "The 10-year minus 2-year spread: chart the inversions yourself." },
    { type: "Course", title: "Financial Markets (ECON 252)", by: "Robert Shiller — Open Yale Courses", url: "https://oyc.yale.edu/economics/econ-252", note: "US-centred lectures on stocks, bonds, the Fed and regulation." }
  ]
});
