FIN.modules.push({
  id: "macro", num: 4, phase: "I",
  title: "Macroeconomics",
  summary: "GDP, inflation, interest rates, central banks and government budgets — the whole economy at once.",
  lede: "Macroeconomics is the weather system that every market lives inside. Learn to read it and half of the daily financial news suddenly makes sense.",
  time: "60 min", level: "Beginner → Intermediate",
  objectives: [
    "Define GDP and its components (C + I + G + NX)",
    "Explain the business cycle and recessions",
    "Understand how central banks (RBI, Fed) use interest rates to fight inflation",
    "Distinguish monetary policy from fiscal policy",
    "Read a chart of inflation vs interest rates"
  ],
  body: `
<h2>Measuring an economy: GDP</h2>
<p><strong>Gross Domestic Product</strong> is the total market value of all final goods and services produced within a country in a year. It is the economy's scorecard.</p>
<div class="formula">GDP = C + I + G + (X − M)</div>
<dl class="def">
  <dt>C — Consumption</dt><dd>Household spending on food, rent, phones, travel. In India this is roughly 55–60% of GDP.</dd>
  <dt>I — Investment</dt><dd>Business spending on factories, machines, software; also new housing.</dd>
  <dt>G — Government spending</dt><dd>Roads, defence, salaries, schemes (not transfer payments like pensions).</dd>
  <dt>X − M — Net exports</dt><dd>Exports minus imports. India usually runs a trade <em>deficit</em> (imports more than it exports), largely because of crude oil and gold.</dd>
</dl>
<p>Two refinements matter. <strong>Nominal GDP</strong> uses today's prices; <strong>real GDP</strong> strips out inflation, so it shows true growth in output. And <strong>GDP per capita</strong> (GDP ÷ population) is a better gauge of living standards: India is the world's 4th–5th largest economy by total GDP, but per-person income is still far below that of rich countries.</p>

<h2>The business cycle</h2>
<p>Economies don't grow in a straight line. They oscillate around a long-term trend through <strong>expansions</strong> and <strong>contractions</strong>.</p>
<figure data-chart="cycle"></figure>
<p>A <strong>recession</strong> is commonly described as two consecutive quarters of falling real GDP (the US officially uses a broader judgement by the NBER). A deep, prolonged one is a <strong>depression</strong>. Stock markets are <em>forward-looking</em>: they often fall before a recession starts and recover before it ends.</p>

<h2>The big four indicators</h2>
<div class="grid-2">
  <div class="card"><span class="tag">Growth</span><h4>Real GDP growth</h4><p>Is the economy expanding? India has typically grown 6–8% a year; the US 2–3%.</p></div>
  <div class="card"><span class="tag">Prices</span><h4>Inflation (CPI)</h4><p>Consumer Price Index measures the cost of a typical basket. India's RBI targets 4%; the US Fed targets 2%.</p></div>
  <div class="card"><span class="tag">Jobs</span><h4>Unemployment</h4><p>Share of people seeking work who can't find it. In the US, the monthly "jobs report" moves markets worldwide.</p></div>
  <div class="card"><span class="tag">Money</span><h4>Interest rates</h4><p>The price of borrowing money. Set at the short end by the central bank; longer rates set by bond markets.</p></div>
</div>

<h2>Central banks and monetary policy</h2>
<p>A <strong>central bank</strong> manages a nation's money: India's is the <em>Reserve Bank of India</em>, America's the <em>Federal Reserve</em> ("the Fed"). Its main lever is the short-term interest rate.</p>
<table>
  <thead><tr><th>Tool</th><th>What it is</th><th>Effect of raising it</th></tr></thead>
  <tbody>
    <tr><td>Repo rate (India) / Fed funds rate (US)</td><td>Rate at which banks borrow short-term from the central bank / each other</td><td>Loans get costlier → spending & borrowing slow → inflation cools</td></tr>
    <tr><td>CRR</td><td>Cash Reserve Ratio — share of deposits banks must park with the RBI</td><td>Less money available for banks to lend</td></tr>
    <tr><td>Open market operations</td><td>Buying/selling government bonds</td><td>Selling bonds pulls money out of the system</td></tr>
    <tr><td>Quantitative easing (QE)</td><td>Large-scale bond buying when rates are already near zero</td><td>(Reverse: QT.) QE floods the system with money, lowering long-term rates</td></tr>
  </tbody>
</table>
<p>The logic chain is simple and worth memorising:</p>
<div class="formula">Inflation too high → raise rates → borrowing & spending fall → demand cools → inflation falls<br>Economy too weak → cut rates → borrowing gets cheaper → spending rises → growth recovers</div>
<p>Below is the most important example in modern history. Hover over it.</p>
<figure data-chart="fed"></figure>

<div class="callout think"><h5>Why rates move stock markets</h5><p>Higher interest rates hurt stocks in three ways: (1) companies pay more on debt, so profits fall; (2) safe bonds and FDs now pay more, so investors need a higher return from risky stocks; (3) future profits are <em>discounted</em> at a higher rate, making them worth less today (you'll see why in Module 05). Growth and tech stocks, whose profits are far in the future, are hit hardest.</p></div>

<h2>Fiscal policy: the government's wallet</h2>
<p><strong>Fiscal policy</strong> is about government spending and taxation, announced in India in the annual Union Budget (1 February).</p>
<ul>
  <li><strong>Fiscal deficit</strong> = total spending − total revenue (excluding borrowing). India's central government aims to bring it toward ~4.5% of GDP.</li>
  <li>Deficits are financed by borrowing — issuing government bonds (G-secs). Large deficits can push interest rates up and "crowd out" private borrowing.</li>
  <li>In a recession, governments often spend more (<em>expansionary</em> policy); when the economy overheats, they tighten.</li>
</ul>
<div class="grid-2">
  <div class="card"><span class="tag">Monetary policy</span><h4>Central bank</h4><p>Interest rates and money supply. Fast to change, works with a lag of 6–18 months.</p></div>
  <div class="card"><span class="tag">Fiscal policy</span><h4>Government</h4><p>Spending and taxes. Slower (needs Parliament), but can target specific sectors.</p></div>
</div>

<h2>The external sector</h2>
<p>A country's dealings with the rest of the world are recorded in its <strong>balance of payments</strong>. The <strong>current account</strong> covers trade in goods and services plus remittances (India receives the world's largest remittances — over $100 billion a year). A current account deficit must be funded by capital inflows — foreign investment into Indian stocks, bonds and businesses (FPI and FDI).</p>
<p>The <strong>exchange rate</strong> (₹ per $) is the price of one currency in another. When foreign investors pull money out, they sell rupees for dollars, and the rupee weakens. A weaker rupee makes imports (especially oil) costlier — feeding inflation — but helps exporters like IT services firms. The RBI holds <strong>foreign exchange reserves</strong> (around $650–700 billion) partly to smooth these swings.</p>

<h2>Schools of thought, in one paragraph</h2>
<p><strong>Keynesians</strong> (after John Maynard Keynes, 1936) argue that in slumps demand collapses, and governments should spend to fill the gap. <strong>Monetarists</strong> (Milton Friedman) emphasise controlling the money supply, and blame inflation on too much money. <strong>Austrian</strong> economists (Hayek) warn that cheap credit creates booms that must bust. Modern central banks blend these: inflation targeting, independent central banks, and active stimulus in crises.</p>
`,
  charts: {
    cycle: { type: "line", xMode: "none", height: 260, duration: 2600,
      title: "The business cycle", subtitle: "Economic output oscillates around a rising long-run trend (illustrative)",
      series: [{ name: "Real GDP", data: Charts.gen.cycle() }, { name: "Long-run trend", color: "#858279", dash: "4 5", data: Charts.gen.trend() }],
      bands: [{ from: 1.7, to: 4.3, label: "Contraction" }, { from: 7.7, to: 10.3, label: "Contraction" }],
      annotations: [{ x: 1.7, label: "Peak", dy: -26 }, { x: 4.3, label: "Trough (recession low)", dy: 34 }, { x: 6, label: "Expansion", dy: -40 }, { x: 7.7, label: "Next peak", dy: -26 }],
      caption: "The gold line is actual output; the grey dashed line is the economy's long-run growth path. Above the trend the economy is 'overheating' (inflation risk); below it there is slack (unemployment). Central banks try to keep the gold line close to the grey one." },
    fed: { type: "line", xMode: "year", ySuffix: "%", height: 320, zeroLine: true,
      title: "US inflation vs the Fed's interest rate, 1970–2024", subtitle: "Annual averages. When inflation surges, the Fed raises rates to choke it off.",
      series: [
        { name: "CPI inflation", color: "#e07a7a", data: [[1970,5.7],[1971,4.4],[1972,3.2],[1973,6.2],[1974,11.0],[1975,9.1],[1976,5.8],[1977,6.5],[1978,7.6],[1979,11.3],[1980,13.5],[1981,10.3],[1982,6.2],[1983,3.2],[1984,4.3],[1985,3.6],[1986,1.9],[1987,3.6],[1988,4.1],[1989,4.8],[1990,5.4],[1991,4.2],[1992,3.0],[1993,3.0],[1994,2.6],[1995,2.8],[1996,3.0],[1997,2.3],[1998,1.6],[1999,2.2],[2000,3.4],[2001,2.8],[2002,1.6],[2003,2.3],[2004,2.7],[2005,3.4],[2006,3.2],[2007,2.9],[2008,3.8],[2009,-0.4],[2010,1.6],[2011,3.2],[2012,2.1],[2013,1.5],[2014,1.6],[2015,0.1],[2016,1.3],[2017,2.1],[2018,2.4],[2019,1.8],[2020,1.2],[2021,4.7],[2022,8.0],[2023,4.1],[2024,2.9]] },
        { name: "Fed funds rate", color: "#86a8d8", data: [[1970,7.2],[1971,4.7],[1972,4.4],[1973,8.7],[1974,10.5],[1975,5.8],[1976,5.0],[1977,5.5],[1978,7.9],[1979,11.2],[1980,13.4],[1981,16.4],[1982,12.3],[1983,9.1],[1984,10.2],[1985,8.1],[1986,6.8],[1987,6.7],[1988,7.6],[1989,9.2],[1990,8.1],[1991,5.7],[1992,3.5],[1993,3.0],[1994,4.2],[1995,5.8],[1996,5.3],[1997,5.5],[1998,5.4],[1999,5.0],[2000,6.2],[2001,3.9],[2002,1.7],[2003,1.1],[2004,1.35],[2005,3.2],[2006,5.0],[2007,5.0],[2008,1.9],[2009,0.16],[2010,0.18],[2011,0.1],[2012,0.14],[2013,0.11],[2014,0.09],[2015,0.13],[2016,0.4],[2017,1.0],[2018,1.8],[2019,2.2],[2020,0.4],[2021,0.08],[2022,1.7],[2023,5.0],[2024,5.1]] }
      ],
      annotations: [
        { x: 1981, s: 1, label: "Volcker shock: rates ~16–20%", dy: -14, dx: 60 },
        { x: 2009, s: 1, label: "2008 crisis: rates to zero", dy: -60, dx: 0 },
        { x: 2022, s: 0, label: "2022: inflation 8%", dy: -40, dx: -40 }
      ],
      caption: "Red is inflation, blue is the Fed's policy rate. In the late 1970s inflation ran away; Fed chair Paul Volcker pushed rates far above inflation, causing a recession but breaking inflation for decades. After 2008 rates sat near zero for years. In 2021–22 inflation spiked post-COVID, and the Fed hiked at the fastest pace in 40 years.",
      source: "US BLS (CPI-U, annual avg) and Federal Reserve (effective fed funds, annual avg), rounded." }
  },
  terms: [
    ["GDP", "Gross Domestic Product: the total value of final goods and services produced in a country in a period."],
    ["Real GDP", "GDP adjusted for inflation; measures actual output growth."],
    ["Recession", "A significant, broad decline in economic activity; often two straight quarters of falling real GDP."],
    ["CPI", "Consumer Price Index — tracks the price of a typical household basket; the main inflation gauge."],
    ["Repo rate", "The rate at which the RBI lends short-term to banks; India's key policy rate."],
    ["Fed funds rate", "The US central bank's target rate for overnight lending between banks."],
    ["Monetary policy", "Central-bank actions on interest rates and money supply."],
    ["Fiscal policy", "Government decisions on spending and taxation."],
    ["Fiscal deficit", "Government spending minus revenue (excluding borrowing)."],
    ["Quantitative easing", "Central-bank purchases of bonds to inject money and lower long-term rates."],
    ["Current account", "A country's trade in goods & services plus income and remittances with the rest of the world."],
    ["Forex reserves", "Foreign currency and gold held by a central bank to stabilise the currency."],
    ["FPI / FDI", "Foreign Portfolio Investment (stocks/bonds, fast-moving) vs Foreign Direct Investment (ownership of businesses, long-term)."]
  ],
  quiz: [
    { q: "Which of these is NOT counted directly in GDP?", o: ["A family buying a new car", "The government building a highway", "A pension payment to a retiree", "A company buying new machinery"], a: 2, why: "Pensions are transfer payments — money moved, not production. GDP counts goods and services produced." },
    { q: "Inflation is well above the RBI's 6% upper band. What is the RBI most likely to do?", o: ["Cut the repo rate", "Raise the repo rate", "Print more money", "Lower the CRR"], a: 1, why: "Raising rates makes borrowing costlier, slowing demand and pulling inflation down." },
    { q: "Why did the Fed raise rates to nearly 20% around 1980?", o: ["To boost stock prices", "To break very high inflation", "To weaken the dollar", "Because of the 2008 crisis"], a: 1, why: "Paul Volcker's tightening caused a recession but ended a decade of double-digit inflation." },
    { q: "Foreign investors sell Indian shares and take their money home. The rupee will most likely…", o: ["Strengthen", "Weaken", "Stay fixed", "Be devalued by the government"], a: 1, why: "They sell rupees to buy dollars; more supply of rupees in forex markets pushes its price down." },
    { q: "Which of these is fiscal policy?", o: ["RBI cutting the repo rate", "The Fed buying bonds (QE)", "The government cutting income tax in the Budget", "Banks raising FD rates"], a: 2, why: "Fiscal policy = government spending and taxation. The others are monetary policy or bank decisions." },
    { q: "Why are tech/growth stocks especially sensitive to rising interest rates?", o: ["They have no customers", "Most of their profits are expected far in the future, and higher rates shrink the present value of future cash", "They pay high dividends", "They are owned by the government"], a: 1, why: "Discounting future cash flows at a higher rate reduces their value today — more so the further out the cash is." }
  ],
  sources: [
    { type: "Course", title: "MIT 14.02 Principles of Macroeconomics", by: "MIT OpenCourseWare (Spring 2023)", url: "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/", note: "Full lecture series on GDP, money, interest rates, open economies." },
    { type: "Book", title: "Macroeconomics", by: "Olivier Blanchard (MIT)", note: "The standard intermediate text, written by a former IMF chief economist." },
    { type: "Book", title: "Principles for Dealing with the Changing World Order", by: "Ray Dalio", note: "Big-picture view of debt cycles, reserve currencies and empires." },
    { type: "Website", title: "RBI Monetary Policy Statements", by: "Reserve Bank of India", url: "https://www.rbi.org.in/", note: "Read the bi-monthly MPC statement — this module in real life." },
    { type: "Data", title: "FRED: CPI and Fed Funds Rate", by: "St. Louis Fed", url: "https://fred.stlouisfed.org/", note: "Recreate the chart above with live data." },
    { type: "Video", title: "How The Economic Machine Works (30 min)", by: "Ray Dalio", url: "https://www.youtube.com/watch?v=PHe0bXAIuk0", note: "The best half-hour explanation of credit cycles ever made." }
  ]
});
