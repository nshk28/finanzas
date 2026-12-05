FIN.modules.push({
  id: "stocks", num: 7, phase: "III",
  title: "The Stock Market",
  summary: "What a share really is, how companies list, what indices measure, and why stocks rise over time.",
  lede: "A share is not a lottery ticket. It is a slice of a real business — its factories, brands, profits and future. Over long periods, stock prices follow the profits of the companies behind them.",
  time: "50 min", level: "Beginner",
  objectives: [
    "Explain what owning a share means and what rights it gives",
    "Follow a company's journey from private to listed (IPO)",
    "Understand market capitalisation and how indices like Nifty 50 are built",
    "See why stocks have historically beaten other assets — and the price of that return"
  ],
  body: `
<h2>What is a share?</h2>
<p>A company's ownership is divided into units called <strong>shares</strong> (or stocks, or equity). Own one share of a company with 100 crore shares and you own one hundred-croreth of it. That gives you:</p>
<ul>
  <li>A claim on its <strong>profits</strong> — paid out as <em>dividends</em> or reinvested to grow the business (raising the value of your share).</li>
  <li><strong>Voting rights</strong> at shareholder meetings — electing directors, approving major decisions.</li>
  <li><strong>Limited liability</strong> — if the company collapses, you can lose what you invested, but never more.</li>
</ul>
<p>Shareholders are paid <em>last</em>: if a company is liquidated, lenders and bondholders are paid first, and shareholders get what's left. That's why equity is riskier than debt — and why it must offer higher returns.</p>

<h2>From garage to stock exchange</h2>
<ol class="steps">
  <li><strong>Founders and friends</strong> fund the idea with savings.</li>
  <li><strong>Angels and venture capital</strong> buy stakes as it grows (Module 15).</li>
  <li><strong>Private equity</strong> funds larger, more mature growth.</li>
  <li><strong>IPO</strong> — Initial Public Offering. The company files a prospectus (DRHP) with SEBI, investment banks set a price band, the public subscribes, and shares are <em>listed</em> on NSE/BSE.</li>
  <li><strong>Life as a listed company</strong> — quarterly results, disclosure rules, analysts, and a price that changes every second.</li>
</ol>
<p>After listing, companies can raise more through <em>follow-on offers</em> (FPO), <em>rights issues</em> or <em>QIPs</em>, and return money via <em>dividends</em> and <em>buybacks</em>. A <strong>stock split</strong> (one ₹1,000 share becomes two ₹500 shares) or a <strong>bonus issue</strong> changes the number of shares but not the value of your stake.</p>

<h2>Market capitalisation</h2>
<div class="formula">Market cap = Share price × Total shares outstanding</div>
<p>Market cap is what the stock market says the whole company is worth. SEBI classifies Indian stocks by rank:</p>
<div class="grid-3">
  <div class="card"><span class="tag">Top 100</span><h4>Large cap</h4><p>Reliance, HDFC Bank, TCS, Infosys. Stable, well researched.</p></div>
  <div class="card"><span class="tag">101–250</span><h4>Mid cap</h4><p>Growing companies; more upside, more volatility.</p></div>
  <div class="card"><span class="tag">251+</span><h4>Small cap</h4><p>Smaller, less liquid, can multiply — or vanish.</p></div>
</div>

<h2>Indices: the market's thermometer</h2>
<p>An <strong>index</strong> tracks a basket of stocks to show how "the market" or a segment is doing.</p>
<table>
  <thead><tr><th>Index</th><th>What it holds</th></tr></thead>
  <tbody>
    <tr><td>Sensex (BSE)</td><td>30 large, liquid companies. Launched 1986 with base 100 in 1978–79.</td></tr>
    <tr><td>Nifty 50 (NSE)</td><td>50 large companies across sectors. The most-followed Indian benchmark.</td></tr>
    <tr><td>Nifty Bank</td><td>The most liquid banking stocks; heavily traded in derivatives.</td></tr>
    <tr><td>Nifty Midcap 150 / Smallcap 250</td><td>The middle and smaller tiers of the market.</td></tr>
  </tbody>
</table>
<p>Most indices are <strong>free-float market-cap weighted</strong>: bigger companies (counting only shares available to the public) get bigger weights. So a 5% move in HDFC Bank moves the Nifty far more than a 5% move in a smaller member. An <strong>index fund</strong> or <strong>ETF</strong> simply buys all the stocks in the index in the same proportions — cheap, diversified, and hard to beat.</p>

<figure data-chart="nifty"></figure>

<h2>Why do stocks go up over time?</h2>
<p>Not by magic. Over long periods, a stock's return comes from three sources:</p>
<div class="formula">Total return ≈ Dividend yield + Earnings growth + Change in valuation (P/E)</div>
<p>Companies reinvest profits, grow with the economy and inflation, and pay dividends. Over decades, the first two dominate. Over months, the third — the mood-driven change in what people will pay per rupee of earnings — dominates. That's why the short term feels like a casino and the long term looks like a staircase.</p>

<div class="callout think"><h5>The price of admission</h5><p>Look at the chart again. The Nifty multiplied roughly 25× from 1996 to 2024 — but it also fell ~60% in 2008 and ~38% in early 2020, and went nowhere for long stretches (2008–2013). Equity returns are the reward for sitting through those drops without selling. Most people who lose money in stocks lose it by selling in panic or buying in euphoria.</p></div>

<h2>Corporate actions you'll see</h2>
<dl class="def">
  <dt>Dividend</dt><dd>Cash paid per share from profits. The stock price drops by about the dividend on the <em>ex-date</em>.</dd>
  <dt>Buyback</dt><dd>Company buys its own shares, reducing share count so each remaining share owns more.</dd>
  <dt>Stock split</dt><dd>Divides each share into more shares at a proportionally lower price. Value unchanged.</dd>
  <dt>Bonus issue</dt><dd>Free extra shares to existing holders (e.g. 1:1). Value unchanged, more liquidity.</dd>
  <dt>Rights issue</dt><dd>Existing shareholders get the right to buy new shares, usually at a discount.</dd>
</dl>
`,
  charts: {
    nifty: { type: "line", xMode: "year", logToggle: true, height: 320,
      title: "Nifty 50, 1995–2024", subtitle: "Year-end closes (plus the March 2020 low) — try switching to log scale",
      series: [{ name: "Nifty 50", area: true, data: [[1995.99,908],[1996.99,968],[1997.99,1079],[1998.99,929],[1999.99,1480],[2000.99,1263],[2001.99,1059],[2002.99,1093],[2003.99,1879],[2004.99,2080],[2005.99,2836],[2006.99,3966],[2007.99,6139],[2008.99,2959],[2009.99,5201],[2010.99,6135],[2011.99,4624],[2012.99,5905],[2013.99,6304],[2014.99,8283],[2015.99,7946],[2016.99,8186],[2017.99,10531],[2018.99,10863],[2019.99,12168],[2020.22,7610],[2020.99,13982],[2021.99,17354],[2022.99,18105],[2023.99,21731],[2024.99,23645]] }],
      annotations: [
        { x: 2008.99, label: "2008: −52% in a year", dy: 30, dx: 20 },
        { x: 2020.22, label: "Mar 2020: COVID low", dy: 34, dx: -10 },
        { x: 2003.99, label: "2003–07: 5× boom", dy: -50, dx: -20 }
      ],
      caption: "On the linear scale, the recent years dominate and the 2008 crash in points looks small next to later moves. On the log scale, each percentage move gets equal height — and you can see the 2008 crash was far more severe in percentage terms than anything since.",
      source: "NSE year-end closing values, rounded." }
  },
  terms: [
    ["Share / equity", "A unit of ownership in a company."],
    ["Dividend", "A portion of profits distributed to shareholders."],
    ["IPO", "Initial Public Offering — a company's first sale of shares to the public."],
    ["DRHP", "Draft Red Herring Prospectus — the IPO document filed with SEBI."],
    ["Market capitalisation", "Share price × number of shares; the market value of a company."],
    ["Large / mid / small cap", "SEBI's size classes: top 100, 101–250, and 251+ companies by market cap."],
    ["Index", "A basket of stocks used to measure the performance of a market or segment."],
    ["Free-float", "Shares available for public trading, excluding promoter and locked-in holdings."],
    ["ETF", "Exchange-Traded Fund — a fund (often tracking an index) that trades like a stock."],
    ["Index fund", "A mutual fund that replicates an index; low cost, passive."],
    ["Buyback", "A company repurchasing its own shares."],
    ["Stock split", "Dividing shares into more units at a lower price, with no change in total value."],
    ["Promoter", "The founder/controlling group of an Indian listed company."],
    ["Limited liability", "Shareholders can lose at most what they invested."]
  ],
  quiz: [
    { q: "A company has 50 crore shares trading at ₹400. Its market capitalisation is:", o: ["₹450 crore", "₹2,000 crore", "₹20,000 crore", "₹200 crore"], a: 2, why: "50 crore × ₹400 = ₹20,000 crore." },
    { q: "If a company goes bankrupt, who is paid first?", o: ["Shareholders", "Lenders and bondholders", "Promoters", "SEBI"], a: 1, why: "Debt holders have priority. Shareholders get the residual, often nothing — which is why equity is riskier." },
    { q: "A 1:1 bonus issue doubles your shares. What happens to the value of your holding?", o: ["It doubles", "It halves", "It stays roughly the same", "It becomes zero"], a: 2, why: "Share count doubles but the price roughly halves. Your slice of the company is unchanged." },
    { q: "Why does HDFC Bank move the Nifty more than a smaller Nifty company?", o: ["It trades more often", "The Nifty is weighted by free-float market cap", "Banks have special status", "It's listed on both exchanges"], a: 1, why: "In a market-cap-weighted index, larger companies carry bigger weights." },
    { q: "Over decades, which is the biggest driver of stock returns?", o: ["Daily news", "Changes in P/E multiples", "Earnings growth plus dividends", "Stock splits"], a: 2, why: "Valuation changes dominate the short run, but long-term returns track business earnings and dividends." },
    { q: "Why is a log scale useful for long-run charts like the Nifty since 1995?", o: ["It makes prices look higher", "Equal vertical distances represent equal percentage changes", "It removes crashes", "It shows volume"], a: 1, why: "Log scales let you compare a 50% drop in 2008 with a 50% drop in 2024 fairly." }
  ],
  sources: [
    { type: "Website", title: "Zerodha Varsity — Introduction to Stock Markets", by: "Zerodha", url: "https://zerodha.com/varsity/module/introduction-to-stock-markets/", note: "Chapters on IPOs, indices and corporate actions." },
    { type: "Book", title: "One Up On Wall Street", by: "Peter Lynch", note: "How an ordinary person can find great stocks; very beginner-friendly." },
    { type: "Book", title: "Stocks to Riches", by: "Parag Parikh", note: "Indian investor psychology and long-term equity investing." },
    { type: "Course", title: "MIT 15.401 Finance Theory I — Equities", by: "Andrew Lo — MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", note: "Sessions on equity valuation and the dividend discount model." },
    { type: "Website", title: "NSE Indices", by: "NSE Indices Ltd", url: "https://www.niftyindices.com/", note: "Index methodology documents and constituent weights." }
  ]
});
