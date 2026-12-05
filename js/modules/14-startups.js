FIN.modules.push({
  id: "startups", num: 15, phase: "VI",
  title: "Reading a Startup",
  summary: "What makes a startup, how venture capital works, the metrics that matter, and a 9-factor framework for judging any startup like a VC.",
  lede: "A startup is a company designed to grow very fast, under extreme uncertainty. Reading one well means judging a team, a market and an idea long before there are reliable numbers.",
  time: "80 min", level: "Intermediate",
  objectives: [
    "Define a startup and trace the funding journey from idea to IPO",
    "Understand venture capital economics: funds, the power law and 'returning the fund'",
    "Use key startup metrics: TAM, CAC, LTV, burn, runway, retention",
    "Read a term sheet's basics and model dilution across rounds",
    "Evaluate a startup with a 9-factor VC framework"
  ],
  body: `
<h2>What is a startup?</h2>
<p>Not every new business is a startup. A new restaurant or consultancy is a small business: it can be profitable from early on, but it grows roughly in line with the effort put in. A <strong>startup</strong> is built to find a <em>repeatable, scalable</em> business model and grow extremely fast. Paul Graham of Y Combinator put it simply: a startup is a company designed to grow fast. Everything else follows from that.</p>
<div class="grid-3">
  <div class="card"><span class="tag">Scalable</span><h4>Low marginal cost</h4><p>Serving the millionth customer costs little more than the thousandth — typical of software and platforms.</p></div>
  <div class="card"><span class="tag">Large market</span><h4>Big enough to matter</h4><p>The opportunity must support a company worth hundreds of crores or billions of dollars.</p></div>
  <div class="card"><span class="tag">Uncertain</span><h4>Unproven model</h4><p>Product, customers and economics are hypotheses until proven. Most startups fail.</p></div>
</div>

<h2>The funding journey</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Stage</th><th>Typical source</th><th>What it proves</th><th>Indicative size (India)</th></tr></thead>
  <tbody>
    <tr><td>Bootstrapping / pre-seed</td><td>Founders, friends & family</td><td>The problem is real; a prototype exists</td><td>Own savings – ₹1 crore</td></tr>
    <tr><td>Seed</td><td>Angels, accelerators (Y Combinator, Antler), seed funds</td><td>Early users love it (product–market fit signals)</td><td>₹2–15 crore</td></tr>
    <tr><td>Series A</td><td>Venture capital firms</td><td>A repeatable way to acquire customers</td><td>$3–15M</td></tr>
    <tr><td>Series B, C…</td><td>Larger VCs, growth funds</td><td>Scaling: new markets, products, teams</td><td>$15–100M+</td></tr>
    <tr><td>Growth / pre-IPO</td><td>Private equity, crossover funds, sovereign funds</td><td>Path to profitability at scale</td><td>$100M+</td></tr>
    <tr><td>Exit</td><td>IPO or acquisition</td><td>Investors get liquidity</td><td>—</td></tr>
  </tbody>
</table></div>
<p>Other instruments: <strong>convertible notes</strong> and <strong>SAFEs</strong> (investment now that converts into shares at the next priced round, usually at a discount or under a valuation cap), <strong>venture debt</strong> (loans to VC-backed companies), and <strong>corporate VC</strong> (investment arms of large companies).</p>

<h2>How venture capital works</h2>
<p>Patrick Vernon's <em>Venture Capital Strategy</em> organises a VC's job into a four-part cycle — a useful mental model:</p>
<ol class="steps">
  <li><strong>Fundraise.</strong> The VC firm (the <em>general partners</em>, GPs) raises a fund from <em>limited partners</em> (LPs) — pension funds, endowments, family offices, wealthy individuals. Funds typically last about 10 years. GPs usually charge ~2% a year in management fees plus ~20% of profits (<em>carried interest</em>): "2 and 20".</li>
  <li><strong>Invest.</strong> Source deals, do due diligence, negotiate the term sheet, and buy a minority stake — often with a board seat.</li>
  <li><strong>Grow.</strong> Help portfolio companies hire, sell and raise follow-on rounds; reserve capital to defend ownership (<em>pro-rata</em>) in winners.</li>
  <li><strong>Exit.</strong> Sell through an acquisition or IPO, and return cash to LPs.</li>
</ol>

<h3>The power law</h3>
<p>Venture returns are not a bell curve. Most investments return little or nothing; a tiny few return many times the fund. Look at an illustrative 20-company portfolio:</p>
<figure data-chart="power"></figure>
<p>This shapes everything a VC does. Because one winner must pay for all the losers, <strong>every investment must have the potential to "return the fund" on its own</strong>. That's why VCs ask about huge markets and ignore nice-but-small businesses — not because small businesses are bad, but because they don't fit the fund's maths.</p>

<h3>VC maths, worked backwards</h3>
<div class="formula">Ownership at exit × Exit value ≥ Fund size</div>
<p>Say a ₹800 crore (~$100M) fund buys 20% of a startup at seed. Later rounds dilute that to about 10% by exit. For this single investment to return the whole fund, the company must exit at ₹800 crore ÷ 10% = <strong>₹8,000 crore (~$1 billion)</strong>. If the founder's honest best case is a ₹500 crore company, it may be a great business — but it's not a VC deal.</p>

<h2>Dilution and the cap table</h2>
<p>Each new round issues new shares, shrinking every existing holder's percentage — <strong>dilution</strong>. Founders accept it because a smaller slice of a much bigger pie is worth more. The <strong>cap table</strong> records who owns what. Experiment:</p>
<figure data-chart="dilution"></figure>
<div class="formula">Post-money valuation = Pre-money valuation + New investment &nbsp;·&nbsp; Investor's stake = Investment ÷ Post-money</div>

<h3>Term sheet terms worth knowing</h3>
<dl class="def">
  <dt>Pre / post-money</dt><dd>The company's valuation before / after the new money arrives.</dd>
  <dt>Option pool (ESOP)</dt><dd>Shares reserved for future employees; usually created before the round, so it dilutes founders, not new investors.</dd>
  <dt>Liquidation preference</dt><dd>Investors get their money back (1× is standard) before common shareholders in a sale or wind-down. "Participating" preferences are harsher for founders.</dd>
  <dt>Pro-rata rights</dt><dd>The right to invest in future rounds to keep one's ownership percentage.</dd>
  <dt>Anti-dilution</dt><dd>Protection that adjusts an investor's price if a later round is at a lower valuation (a <em>down round</em>).</dd>
  <dt>Board seat</dt><dd>Lead investors often take a seat on the board to oversee and support the company.</dd>
</dl>

<h2>The metrics that matter</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Metric</th><th>Meaning</th><th>Rule of thumb</th></tr></thead>
  <tbody>
    <tr><td>TAM / SAM / SOM</td><td>Total, serviceable, and realistically obtainable market</td><td>Build bottom-up: number of customers × price</td></tr>
    <tr><td>MRR / ARR</td><td>Monthly / annual recurring revenue (for subscription businesses)</td><td>Growth rate matters more than size early on</td></tr>
    <tr><td>Growth rate</td><td>Month-on-month or year-on-year</td><td>Early SaaS: "triple, triple, double, double" year on year is elite</td></tr>
    <tr><td>CAC</td><td>Customer acquisition cost: sales + marketing ÷ new customers</td><td>Falling or stable as you scale</td></tr>
    <tr><td>LTV</td><td>Lifetime value: gross profit a customer generates before leaving</td><td>LTV ÷ CAC ≥ 3 is healthy</td></tr>
    <tr><td>Payback period</td><td>Months to recover CAC from a customer's gross profit</td><td>Under 12–18 months</td></tr>
    <tr><td>Churn / retention</td><td>% of customers (or revenue) lost / kept each period</td><td>Net revenue retention &gt; 100% is excellent</td></tr>
    <tr><td>Gross margin</td><td>(Revenue − direct costs) ÷ Revenue</td><td>Software 70%+; marketplaces and D2C much lower</td></tr>
    <tr><td>Burn rate & runway</td><td>Net cash spent per month; months until cash runs out</td><td>Keep 18–24 months of runway after a raise</td></tr>
    <tr><td>Unit economics</td><td>Profit or loss on each unit sold or customer served</td><td>Must turn positive at scale — or growth just multiplies losses</td></tr>
  </tbody>
</table></div>

<h2>A 9-factor framework for reading any startup</h2>
<p>Vernon's book groups a VC's evaluation into three "fits", each with three factors. Use it as a checklist when you read about any startup — and write a one-page memo scoring each.</p>
<div class="grid-3">
  <div class="card"><span class="tag">A · Product / Market fit</span><h4>Is there a real, big need?</h4><p><strong>1. Value proposition</strong> — whose pain, how painful, and is the solution 10× better, faster or cheaper?<br><strong>2. Market size</strong> — a credible, bottom-up TAM, growing with clear trends.<br><strong>3. Traction</strong> — paying customers, engagement, retention, LOIs, credible early investors.</p></div>
  <div class="card"><span class="tag">B · Founder / Industry fit</span><h4>Can these people win here?</h4><p><strong>4. Team</strong> — domain expertise, track record, coachability, skin in the game, gaps covered.<br><strong>5. Secret sauce</strong> — a defensible advantage: network effects, IP, data, switching costs, partnerships.<br><strong>6. Business model</strong> — how money is made; CAC, LTV, margins; growth vs profitability.</p></div>
  <div class="card"><span class="tag">C · Fund fit</span><h4>Does it work for this investor?</h4><p><strong>7. Growth milestones</strong> — what this round's money will prove, and the value it creates by the next round.<br><strong>8. Exit strategy</strong> — likely acquirers or IPO path, comparable exits.<br><strong>9. Return analysis</strong> — after dilution, can it plausibly return the fund?</p></div>
</div>

<h3>Questions to ask, in plain words</h3>
<ul>
  <li>Why now? What changed (technology, regulation, behaviour) that makes this possible today?</li>
  <li>Who is the customer, and what are they using today instead?</li>
  <li>Would customers be very disappointed if the product disappeared tomorrow?</li>
  <li>Why will this team beat the incumbent and the ten other startups chasing the same idea?</li>
  <li>What has to be true for this to become a ₹10,000 crore company — and how likely is each piece?</li>
</ul>

<div class="callout india"><h5>India's startup ecosystem</h5><p>India is the world's third-largest startup ecosystem, with over 100 unicorns (startups valued at $1B+). Landmarks: <strong>Flipkart</strong>'s $16 billion sale to Walmart (2018), the largest e-commerce acquisition ever at the time; <strong>Zomato</strong>'s 2021 IPO, which opened the door for loss-making tech listings; UPI enabling fintechs like PhonePe and Paytm. Cautionary tales: <strong>Byju's</strong>, once valued at about $22 billion, collapsed amid governance failures and debt disputes; the 2022–23 "funding winter" forced many startups to cut costs and chase profitability. Policy support comes through <em>Startup India</em> and the SIDBI Fund of Funds.</p></div>

<div class="callout warn"><h5>Why most startups fail</h5><p>Common causes: no real market need, running out of cash, the wrong team, being out-competed, pricing and cost problems, and poor timing. As an investor (or employee taking ESOPs), assume any single startup will probably fail — and size your bets accordingly.</p></div>
`,
  charts: {
    power: { type: "columns", title: "The power law in a venture portfolio", subtitle: "Illustrative: 20 investments of equal size, ranked by multiple returned (×)",
      height: 300, suffix: "×",
      items: [["1", 0, "#e07a7a", "0"], ["2", 0, "#e07a7a", "0"], ["3", 0, "#e07a7a", "0"], ["4", 0, "#e07a7a", "0"], ["5", 0, "#e07a7a", "0"], ["6", 0, "#e07a7a", "0"], ["7", 0, "#e07a7a", "0"], ["8", 0.2, "#e07a7a", "0.2"], ["9", 0.5, "#e07a7a", "0.5"], ["10", 0.5, "#e07a7a", "0.5"], ["11", 1, "#858279", "1"], ["12", 1, "#858279", "1"], ["13", 1.5, "#858279", "1.5"], ["14", 2, "#c9a96a", "2"], ["15", 2, "#c9a96a", "2"], ["16", 3, "#c9a96a", "3"], ["17", 4, "#c9a96a", "4"], ["18", 6, "#74c69d", "6"], ["19", 10, "#74c69d", "10"], ["20", 60, "#74c69d", "60×"]],
      caption: "Seven companies return nothing and ten more return less than 3×. One company returns 60× — on its own, three times the entire fund. Total: 91.7× across 20 investments ≈ 4.6× the fund. Remove that single winner and the fund barely returns 1.6× before fees. That is why VCs hunt for outliers.",
      source: "Hypothetical portfolio for teaching, consistent with the power-law pattern widely documented in venture returns." },
    dilution: { type: "dilution", title: "Cap table & dilution simulator", subtitle: "Founders start with 90% and a 10% employee option pool. Adjust each round's raise and pre-money valuation.",
      caption: "Each column shows ownership after a round. New investors buy a slice equal to raise ÷ post-money; everyone else shrinks proportionally. Try a big raise at a low valuation and watch founders lose control; then try raising less at a higher valuation. The second readout shows why founders accept dilution: their smaller slice can be worth far more." }
  },
  terms: [
    ["Startup", "A young company designed to grow very fast by finding a scalable business model."],
    ["Bootstrapping", "Funding a company from founders' savings and revenue, without outside investors."],
    ["Angel investor", "An individual investing personal money in early-stage startups."],
    ["Accelerator", "A programme giving startups small investment, mentorship and a demo day (e.g. Y Combinator)."],
    ["Venture capital", "Professional funds investing in high-growth startups in exchange for equity."],
    ["LP / GP", "Limited Partners provide a fund's capital; General Partners manage it."],
    ["Carried interest", "The GP's share of fund profits, typically 20%."],
    ["Power law", "A distribution where a few outcomes account for most of the total — typical of VC returns."],
    ["Pre-money / post-money", "Company valuation before / after new investment."],
    ["Dilution", "Reduction in ownership percentage when new shares are issued."],
    ["Cap table", "A record of a company's shareholders and their ownership."],
    ["ESOP / option pool", "Shares reserved to grant to employees."],
    ["Liquidation preference", "Investors' right to be repaid before common shareholders in an exit."],
    ["SAFE / convertible note", "Investments that convert into equity at a later priced round."],
    ["Down round", "A funding round at a lower valuation than the previous one."],
    ["TAM / SAM / SOM", "Total, serviceable and obtainable market size."],
    ["CAC", "Customer Acquisition Cost."],
    ["LTV", "Lifetime Value of a customer, usually measured in gross profit."],
    ["Burn rate", "Net cash a company spends each month."],
    ["Runway", "Months until a company runs out of cash at its current burn rate."],
    ["Product–market fit", "When a product satisfies strong demand in a good market; customers pull it from you."],
    ["Unicorn", "A privately held startup valued at $1 billion or more."]
  ],
  quiz: [
    { q: "An investor puts in ₹10 crore at a ₹40 crore pre-money valuation. What stake do they get?", o: ["25%", "20%", "10%", "40%"], a: 1, why: "Post-money = 40 + 10 = ₹50 crore. Stake = 10 ÷ 50 = 20%." },
    { q: "Why do VCs insist each investment could 'return the fund'?", o: ["Regulations require it", "Returns follow a power law — a few winners must pay for many failures", "To reduce taxes", "Because startups rarely fail"], a: 1, why: "With most investments returning little, the fund's result depends on one or two huge outcomes." },
    { q: "A startup's CAC is ₹6,000 and LTV (gross profit) is ₹9,000. LTV/CAC is:", o: ["0.67 — healthy", "1.5 — below the common 3× benchmark", "3 — ideal", "15"], a: 1, why: "9,000 ÷ 6,000 = 1.5. A ratio under ~3 suggests acquisition is too expensive relative to customer value." },
    { q: "A company has ₹24 crore in the bank and burns ₹2 crore a month. Its runway is:", o: ["6 months", "12 months", "24 months", "48 months"], a: 1, why: "Runway = cash ÷ monthly burn = 24 ÷ 2 = 12 months." },
    { q: "With a 1× non-participating liquidation preference, an investor who put in ₹50 crore for 10% gets what in a ₹200 crore sale?", o: ["₹20 crore (10%)", "₹50 crore (their money back, which is more than 10%)", "₹0", "₹200 crore"], a: 1, why: "They choose the greater of 1× their money (₹50 crore) or converting to their 10% share (₹20 crore)." },
    { q: "In Vernon's 9-factor framework, 'secret sauce' belongs to which group?", o: ["Product/Market fit", "Founder/Industry fit", "Fund fit", "Exit strategy"], a: 1, why: "Team, secret sauce (competitive advantage) and business model make up Founder/Industry fit." }
  ],
  sources: [
    { type: "Book", title: "Venture Capital Strategy: How to Think Like a Venture Capitalist", by: "Patrick Vernon (2020)", note: "From your reading list. Part I explains the VC cycle (fundraise, invest, grow, exit) with 'VC maths' problems; Part II's nine-factor framework is the backbone of this module's checklist." },
    { type: "Book", title: "Venture Deals", by: "Brad Feld & Jason Mendelson", note: "The standard guide to term sheets, cap tables and negotiation." },
    { type: "Book", title: "Zero to One", by: "Peter Thiel", note: "On monopolies, secrets and the power law — from a founder and VC." },
    { type: "Book", title: "The Lean Startup", by: "Eric Ries", note: "Build–measure–learn: how startups find product–market fit." },
    { type: "Book", title: "The Power Law", by: "Sebastian Mallaby", note: "A history of venture capital and why its returns are so extreme." },
    { type: "Course", title: "MIT 15.390 New Enterprises", by: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/15-390-new-enterprises-spring-2013/", note: "MIT Sloan's core entrepreneurship course: market, customer, team, funding." },
    { type: "Course", title: "Y Combinator Startup Library", by: "Y Combinator", url: "https://www.ycombinator.com/library", note: "Free talks and essays from the world's best-known accelerator — fundraising, growth, product–market fit." },
    { type: "Website", title: "Paul Graham's essays", by: "paulgraham.com", url: "https://paulgraham.com/articles.html", note: "Start with 'Startup = Growth' and 'How to Get Startup Ideas'." },
    { type: "Website", title: "Inc42 / Entrackr", by: "Indian startup news", url: "https://inc42.com/", note: "Track Indian funding rounds and practise the 9-factor framework on real companies." }
  ]
});
