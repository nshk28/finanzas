FIN.modules.push({
  id: "finance", num: 5, phase: "II",
  title: "Finance Fundamentals",
  summary: "Time value of money, compounding, risk vs return, and the vocabulary every beginner needs.",
  lede: "Finance is the study of moving money across time and across risk. Two ideas — a rupee today beats a rupee tomorrow, and higher return demands higher risk — explain most of it.",
  time: "60 min", level: "Beginner → Intermediate",
  objectives: [
    "Name the major branches of finance and what each studies",
    "Calculate present and future value, and understand compounding",
    "Explain the risk–return trade-off and diversification",
    "Know the main asset classes and core financial-statement terms"
  ],
  body: `
<h2>The map of finance</h2>
<div class="grid-3">
  <div class="card"><span class="tag">Personal</span><h4>Personal finance</h4><p>Budgeting, saving, insurance, loans, retirement, tax planning for individuals.</p></div>
  <div class="card"><span class="tag">Corporate</span><h4>Corporate finance</h4><p>How companies raise money (debt vs equity), choose projects and return cash to shareholders.</p></div>
  <div class="card"><span class="tag">Public</span><h4>Public finance</h4><p>Government taxation, spending, budgets and debt.</p></div>
  <div class="card"><span class="tag">Markets</span><h4>Investments</h4><p>Valuing and building portfolios of stocks, bonds and other assets.</p></div>
  <div class="card"><span class="tag">Institutions</span><h4>Banking & financial institutions</h4><p>Banks, NBFCs, insurers, mutual funds, exchanges — the plumbing.</p></div>
  <div class="card"><span class="tag">Specialised</span><h4>Risk, quant, fintech, VC</h4><p>Derivatives, quantitative trading, private equity and venture capital (Module 15).</p></div>
</div>

<h2>Idea 1: the time value of money</h2>
<p>₹100 today is worth more than ₹100 a year from now. You could invest today's ₹100 and earn interest; inflation erodes future money; and the future is uncertain. So money has a time value.</p>
<div class="formula">Future Value = PV × (1 + r)<sup>n</sup> &nbsp;&nbsp;·&nbsp;&nbsp; Present Value = FV ÷ (1 + r)<sup>n</sup></div>
<p>Example: ₹1,00,000 invested at 10% for 10 years becomes 1,00,000 × 1.1<sup>10</sup> ≈ <strong>₹2,59,374</strong>. Running it backward — <em>discounting</em> — tells you what a future payment is worth today. If someone promises you ₹2,59,374 in ten years and you could earn 10% elsewhere, it's worth exactly ₹1 lakh now.</p>
<p>Discounting is the single most important calculation in finance. Valuing a bond, a stock, a startup or a factory all comes down to: <em>estimate future cash flows, then discount them to today.</em></p>

<h3>Compounding: the eighth wonder</h3>
<p>Compounding means earning returns on your past returns. The effect is slow at first and then enormous. Drag the sliders — especially the "Years" slider:</p>
<figure data-chart="sip"></figure>
<p>A <strong>SIP</strong> (Systematic Investment Plan) is simply investing a fixed amount every month, usually into a mutual fund. Notice that the longer the time, the more of the final value comes from growth rather than from what you put in. Time in the market matters more than the amount.</p>

<h2>Idea 2: risk and return</h2>
<p>In finance, <strong>risk</strong> usually means uncertainty of outcomes — how widely returns swing — measured by <em>volatility</em> (standard deviation). The core law: <strong>to earn higher expected returns, you must accept more risk.</strong> No free lunch.</p>
<figure data-chart="rr"></figure>

<h3>Diversification: the only free lunch</h3>
<p>If you own one stock and that company fails, you lose everything. If you own fifty across different industries, one failure barely matters. Diversification reduces <em>specific</em> (company-level) risk without reducing expected return. What it can't remove is <em>systematic</em> (market-wide) risk — recessions, rate shocks, pandemics — which hit almost everything at once.</p>
<p>Harry Markowitz formalised this in 1952 as <strong>Modern Portfolio Theory</strong>, and William Sharpe's <strong>CAPM</strong> (1964) followed: investors are only rewarded for systematic risk, measured by <em>beta</em> (how much a stock moves with the market).</p>
<div class="formula">Expected return = Risk-free rate + β × (Market return − Risk-free rate)</div>

<h2>The asset classes</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Asset</th><th>What you own</th><th>Return comes from</th><th>Main risk</th></tr></thead>
  <tbody>
    <tr><td>Cash / FD / savings</td><td>A deposit with a bank</td><td>Interest</td><td>Inflation erodes it</td></tr>
    <tr><td>Bonds / debt</td><td>A loan to a government or company</td><td>Fixed coupons + repayment</td><td>Interest-rate rises, default</td></tr>
    <tr><td>Equity / stocks</td><td>Part-ownership of a company</td><td>Dividends + price growth</td><td>Business and market swings</td></tr>
    <tr><td>Real estate</td><td>Land and buildings</td><td>Rent + appreciation</td><td>Illiquidity, leverage</td></tr>
    <tr><td>Gold & commodities</td><td>Physical goods (or claims on them)</td><td>Price changes only</td><td>No income; volatile</td></tr>
    <tr><td>Alternatives</td><td>Private equity, VC, hedge funds, crypto</td><td>Varies</td><td>Opaque, illiquid or very volatile</td></tr>
  </tbody>
</table></div>

<h3>Bonds: the price–yield seesaw</h3>
<p>A bond pays a fixed coupon. If market interest rates <em>rise</em>, new bonds pay more, so old bonds with lower coupons become less attractive — and their <strong>price falls</strong>. Bond prices and yields always move in opposite directions. The <strong>yield</strong> is the effective annual return you'd get buying the bond at today's price.</p>

<h2>Reading a company's numbers: three statements</h2>
<div class="grid-3">
  <div class="card"><span class="tag">Profit & Loss</span><h4>Income statement</h4><p>Revenue − expenses = profit, over a period. "Did the business make money?"</p></div>
  <div class="card"><span class="tag">Balance sheet</span><h4>Snapshot</h4><p>Assets = Liabilities + Equity, on one date. "What does it own and owe?"</p></div>
  <div class="card"><span class="tag">Cash flow</span><h4>Cash flow statement</h4><p>Actual cash in and out: operating, investing, financing. "Where did the cash really go?"</p></div>
</div>
<p>Profit is an opinion; cash is a fact. Companies can show accounting profits while burning cash — always check both. Module 08 shows how to use these to analyse a stock.</p>

<h2>Leverage: the double-edged sword</h2>
<p><strong>Leverage</strong> is using borrowed money to increase your position. Buy a ₹1 crore flat with ₹20 lakh of your own and ₹80 lakh of loan: if its value rises 10%, your equity grows by ₹10 lakh — a 50% gain. If it falls 20%, your entire ₹20 lakh is wiped out. Nearly every financial crisis in Modules 13 and 14 involves too much leverage.</p>

<h2>Liquidity</h2>
<p><strong>Liquidity</strong> is how quickly you can turn something into cash without a big price cut. A Nifty 50 share is highly liquid; a flat or a startup stake is not. In a panic, liquidity vanishes exactly when people need it — a recurring theme of crises.</p>
`,
  charts: {
    sip: { type: "compound", title: "The power of compounding — SIP calculator", subtitle: "Blue: money you put in. Gold: total value including growth.",
      caption: "The blue area grows in a straight line (you add the same amount each month). The gold area curves upward because returns earn their own returns. At 12% for 25 years, roughly three-quarters of the final value is growth, not contributions. Returns are not guaranteed; real markets go up and down along the way." },
    rr: { type: "scatter", title: "Risk vs return across Indian asset classes", subtitle: "Illustrative long-run averages — volatility (x) vs annual return (y)",
      xMax: 70, yMax: 30, yMin: 0, rf: 6.5, slope: 0.3, xLabel: "Risk: annual volatility (standard deviation)", yLabel: "Expected annual return",
      points: [["Savings / FD", 0.5, 6.5, "#858279"], ["Govt bonds", 4, 7.2, "#86a8d8"], ["Gold", 15, 9.5, "#c9a96a"], ["Nifty 50", 18, 12, "#74c69d"], ["Mid caps", 24, 14, "#74c69d"], ["Small caps", 29, 15, "#e07a7a"], ["Bitcoin", 65, 25, "#b49ad8"]],
      caption: "Each dot is an asset class. Further right means a bumpier ride; higher up means more return on average. Notice the dots roughly follow the dashed line: more return comes with more risk. Nothing sits in the top-left corner (high return, low risk) — when someone offers that, be suspicious.",
      source: "Rounded, illustrative figures based on long-run Indian market history; actual returns vary widely by period." }
  },
  terms: [
    ["Time value of money", "The principle that money available now is worth more than the same amount in the future."],
    ["Present value", "The current worth of a future sum, discounted at a given rate."],
    ["Discount rate", "The rate used to convert future cash flows into present value; reflects time and risk."],
    ["Compounding", "Earning returns on previous returns, causing exponential growth."],
    ["SIP", "Systematic Investment Plan — investing a fixed amount at regular intervals."],
    ["Volatility", "How widely an asset's returns vary; a common measure of risk."],
    ["Diversification", "Spreading investments to reduce company-specific risk."],
    ["Beta", "Sensitivity of a stock's returns to market movements; β > 1 swings more than the market."],
    ["CAPM", "Capital Asset Pricing Model; links expected return to systematic risk (beta)."],
    ["Bond yield", "The effective annual return on a bond at its current price; moves opposite to price."],
    ["Coupon", "The fixed interest payment a bond makes."],
    ["Leverage", "Using borrowed money to increase exposure; magnifies both gains and losses."],
    ["Liquidity", "How easily an asset converts to cash without a large price concession."],
    ["Balance sheet", "Statement of assets, liabilities and equity at a point in time."],
    ["Asset class", "A group of investments with similar characteristics: equity, debt, real estate, commodities, cash."]
  ],
  quiz: [
    { q: "₹50,000 grows at 8% a year for 9 years. Using the Rule of 72, roughly what is it worth?", o: ["₹75,000", "₹1,00,000", "₹1,50,000", "₹2,00,000"], a: 1, why: "72 ÷ 8 = 9 years to double. So ₹50,000 → about ₹1,00,000." },
    { q: "Interest rates in the economy rise sharply. What happens to the price of an existing bond?", o: ["It rises", "It falls", "It stays the same", "It becomes worthless"], a: 1, why: "New bonds pay more, so older bonds with lower coupons are worth less. Prices and yields move inversely." },
    { q: "Which risk can diversification NOT eliminate?", o: ["A single company's CEO scandal", "One firm's factory fire", "A market-wide recession", "A product recall at one company"], a: 2, why: "Systematic (market) risk affects nearly all stocks together; diversification only removes company-specific risk." },
    { q: "A stock has a beta of 1.5. If the market rises 10%, the stock is expected to rise about:", o: ["5%", "10%", "15%", "1.5%"], a: 2, why: "Beta 1.5 means it tends to move 1.5× the market: 1.5 × 10% = 15% (and falls 15% when the market falls 10%)." },
    { q: "Which statement shows what a company owns and owes on a specific date?", o: ["Income statement", "Balance sheet", "Cash flow statement", "Annual budget"], a: 1, why: "The balance sheet is a snapshot: Assets = Liabilities + Equity." },
    { q: "You buy an asset with 20% of your own money and 80% borrowed. The asset falls 20%. Your own capital:", o: ["Falls 20%", "Falls 50%", "Is wiped out", "Is unaffected"], a: 2, why: "A 20% fall on the whole asset equals 100% of your 20% equity stake. That is leverage at work." }
  ],
  sources: [
    { type: "Course", title: "MIT 15.401 Finance Theory I", by: "Andrew Lo — MIT OpenCourseWare (Fall 2008)", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", note: "The best free intro to present value, bonds, stocks, risk and CAPM. Watch sessions 1–6." },
    { type: "Book", title: "The Psychology of Money", by: "Morgan Housel", note: "Why behaviour beats intelligence in personal finance; the chapter on compounding is essential." },
    { type: "Book", title: "Let's Talk Money", by: "Monika Halan", note: "Indian personal finance done right — insurance, SIPs, emergency funds." },
    { type: "Book", title: "Principles of Corporate Finance", by: "Brealey, Myers & Allen", note: "The standard MBA textbook; chapters 2–8 for intermediate learners." },
    { type: "Website", title: "Zerodha Varsity — Personal Finance & Fundamental Analysis", by: "Zerodha", url: "https://zerodha.com/varsity/", note: "India-specific, free and well written." }
  ]
});
