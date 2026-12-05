FIN.modules.push({
  id: "analysis", num: 8, phase: "III",
  title: "Analysing a Company",
  summary: "Fundamental analysis step by step: business quality, financial health, and valuation.",
  lede: "A great company can be a terrible investment if you overpay. Analysis answers two separate questions: is this a good business, and is it a good price?",
  time: "75 min", level: "Intermediate",
  objectives: [
    "Follow a repeatable five-step framework for analysing any listed company",
    "Read the key ratios: growth, margins, ROE/ROCE, debt, cash flow",
    "Value a stock using P/E, P/B, EV/EBITDA and a simple intrinsic-value model",
    "Spot red flags in annual reports"
  ],
  body: `
<h2>The five-step framework</h2>
<ol class="steps">
  <li><strong>Understand the business.</strong> What does it sell, to whom, and why do customers choose it? If you can't explain it to a 12-year-old in two sentences, stop here.</li>
  <li><strong>Judge the moat.</strong> What stops competitors from taking its profits? Brands (Asian Paints, Nestlé), network effects (exchanges, platforms), switching costs (enterprise software), cost advantages (scale), licences/regulation.</li>
  <li><strong>Assess management.</strong> Track record, honesty in past guidance, capital allocation, promoter holding and <em>pledging</em>, related-party transactions.</li>
  <li><strong>Check the financials.</strong> Growth, profitability, balance-sheet strength, cash conversion — over 5–10 years, not one quarter.</li>
  <li><strong>Value it.</strong> Estimate what the business is worth and compare with the price. Insist on a <em>margin of safety</em>.</li>
</ol>
<p>Where to find information: the company's <strong>annual report</strong> (start with the Management Discussion & Analysis), quarterly results and <em>investor presentations</em> on its website, earnings-call transcripts, and exchange filings on NSE/BSE. Screener.in and Tijori are useful free tools for Indian companies.</p>

<h2>Reading the financials</h2>
<figure data-chart="fin"></figure>
<h3>Growth</h3>
<p>Look at <strong>revenue</strong> and <strong>net profit</strong> growth over 5–10 years, expressed as CAGR (compound annual growth rate). Steady 15% beats erratic 40%-then-minus-20%. Ask: is growth coming from selling more units, raising prices, or acquisitions?</p>
<h3>Profitability</h3>
<table>
  <thead><tr><th>Ratio</th><th>Formula</th><th>What it tells you</th><th>Rough guide</th></tr></thead>
  <tbody>
    <tr><td>Operating margin</td><td>EBIT ÷ Revenue</td><td>How much of each ₹ of sales becomes operating profit</td><td>Compare with peers; rising is good</td></tr>
    <tr><td>Net margin</td><td>Net profit ÷ Revenue</td><td>Final profit per ₹ of sales</td><td>Varies hugely by industry</td></tr>
    <tr><td>ROE</td><td>Net profit ÷ Shareholders' equity</td><td>Return the company earns on shareholders' money</td><td>&gt; 15% sustained is strong</td></tr>
    <tr><td>ROCE</td><td>EBIT ÷ (Equity + Debt)</td><td>Return on all capital, including borrowed</td><td>Should exceed cost of capital (~12%)</td></tr>
  </tbody>
</table>
<h3>Financial health</h3>
<table>
  <thead><tr><th>Ratio</th><th>Formula</th><th>Watch for</th></tr></thead>
  <tbody>
    <tr><td>Debt-to-equity</td><td>Total debt ÷ Equity</td><td>&gt; 1 is risky for non-financial firms (banks are different)</td></tr>
    <tr><td>Interest coverage</td><td>EBIT ÷ Interest expense</td><td>&lt; 3× means interest eats a lot of profit</td></tr>
    <tr><td>Current ratio</td><td>Current assets ÷ Current liabilities</td><td>&lt; 1 may signal short-term cash strain</td></tr>
    <tr><td>Free cash flow</td><td>Operating cash flow − Capex</td><td>Cash truly available to owners. Persistent negative FCF with "profits" is a warning.</td></tr>
  </tbody>
</table>
<div class="callout think"><h5>ROE can be flattered by debt</h5><p>A company can boost ROE simply by borrowing more (less equity, same profit). That's why you check ROCE and debt alongside ROE. The <em>DuPont</em> breakdown splits ROE into margin × asset turnover × leverage, revealing which is doing the work.</p></div>

<h2>Valuation: what is it worth?</h2>
<h3>Relative valuation — multiples</h3>
<dl class="def">
  <dt>P/E ratio</dt><dd>Price ÷ Earnings per share. How many years of current profit you're paying for. Nifty's long-run average is around 20×. High P/E means the market expects high growth — or the stock is expensive.</dd>
  <dt>PEG ratio</dt><dd>P/E ÷ earnings growth rate. A P/E of 30 with 30% growth (PEG 1) may be cheaper than a P/E of 15 with 5% growth (PEG 3).</dd>
  <dt>P/B ratio</dt><dd>Price ÷ Book value per share. Most useful for banks and asset-heavy firms.</dd>
  <dt>EV/EBITDA</dt><dd>Enterprise value (market cap + debt − cash) ÷ operating profit before depreciation. Compares companies with different debt levels fairly.</dd>
  <dt>Dividend yield</dt><dd>Annual dividend ÷ Price. Important for mature, cash-rich companies.</dd>
</dl>
<p>Multiples only mean something <strong>compared</strong>: against the company's own history, its peers, and the market. A P/E of 60 is normal for some consumer brands in India and absurd for a steel maker.</p>

<h3>Intrinsic valuation — the DCF idea</h3>
<p>The theoretically correct value of any business is the <strong>present value of all the cash it will generate in the future</strong> (a Discounted Cash Flow, or DCF). A full DCF is beyond a beginner module, but here is a simplified version based on earnings that captures the logic:</p>
<figure data-chart="val"></figure>
<p>Play with the inputs and notice how sensitive the answer is — especially to growth and exit P/E. That's the honest lesson of valuation: it's a range, not a number. Benjamin Graham's answer was the <strong>margin of safety</strong> — only buy when price is well below your conservative estimate of value, so your errors don't ruin you.</p>

<h2>Red flags</h2>
<ul>
  <li>Profits rising but operating cash flow flat or negative (aggressive accounting).</li>
  <li>Receivables or inventory growing much faster than sales.</li>
  <li>High or rising <strong>promoter pledging</strong> of shares.</li>
  <li>Frequent auditor changes, qualified audit opinions, or auditor resignations.</li>
  <li>Large related-party transactions with promoter-owned entities.</li>
  <li>Constant equity dilution or debt to fund operations.</li>
  <li>Management that always blames external factors and changes its story.</li>
</ul>
<div class="callout warn"><h5>Case study: Satyam (2009)</h5><p>Founder Ramalinga Raju confessed that ₹5,000+ crore of the cash on Satyam's balance sheet didn't exist. Signs were there: unusually high cash with low interest income, and a 2008 attempt to buy promoter-linked firms. The stock fell ~78% in one day. Always check whether reported cash earns the interest it should.</p></div>

<h2>Fundamental vs technical analysis</h2>
<p>Everything above is <strong>fundamental analysis</strong>: estimating what a business is worth. <strong>Technical analysis</strong> instead studies price and volume patterns to predict short-term moves (Module 09). Long-term investors rely mainly on fundamentals; traders lean on technicals. Many use both — fundamentals to decide <em>what</em>, technicals to decide <em>when</em>.</p>
`,
  charts: {
    fin: { type: "columns", title: "An example: ten years of a quality compounder", subtitle: "Net profit, ₹ crore — a hypothetical consumer company growing ~16% a year",
      suffix: "", items: [["FY15", 420], ["FY16", 470], ["FY17", 560], ["FY18", 640], ["FY19", 750], ["FY20", 790], ["FY21", 930], ["FY22", 1090], ["FY23", 1260], ["FY24", 1480]],
      caption: "Each bar is one year's profit. Look for a steady staircase, like this one, rather than a zig-zag. Note FY20 — growth slowed (a pandemic year) but didn't collapse. Resilience in bad years is a sign of a strong business. CAGR here ≈ (1480 ÷ 420)^(1/9) − 1 ≈ 15%.",
      source: "Hypothetical figures for teaching." },
    val: { type: "valuation", title: "Simple intrinsic value calculator", subtitle: "Project EPS 5 years out, apply an exit P/E, discount back to today",
      caption: "Value today = EPS × (1 + growth)^5 × exit P/E ÷ (1 + required return)^5. This ignores dividends and assumes your guesses are right — which they won't be exactly. Use it to see which assumptions matter most, not to produce a precise target price." }
  },
  terms: [
    ["Fundamental analysis", "Valuing a security by studying the underlying business, financials and economy."],
    ["Annual report", "A company's yearly document with audited financials and management commentary."],
    ["CAGR", "Compound Annual Growth Rate — the smoothed yearly growth rate over a period."],
    ["EBIT / EBITDA", "Earnings before interest and taxes / plus depreciation and amortisation; operating-profit measures."],
    ["EPS", "Earnings per share: net profit ÷ shares outstanding."],
    ["ROE", "Return on Equity: net profit ÷ shareholders' equity."],
    ["ROCE", "Return on Capital Employed: EBIT ÷ (equity + debt)."],
    ["Debt-to-equity", "Total debt ÷ shareholders' equity; a leverage measure."],
    ["Free cash flow", "Operating cash flow minus capital expenditure."],
    ["P/E ratio", "Share price ÷ earnings per share."],
    ["PEG ratio", "P/E divided by earnings growth rate."],
    ["P/B ratio", "Price ÷ book value per share."],
    ["Enterprise value", "Market cap + debt − cash; the value of the whole business."],
    ["DCF", "Discounted Cash Flow: valuing a business as the present value of its future cash flows."],
    ["Intrinsic value", "An estimate of a business's true worth, independent of its market price."],
    ["Margin of safety", "Buying well below estimated intrinsic value to protect against errors."],
    ["Promoter pledging", "Promoters using their shares as loan collateral; a risk if prices fall."]
  ],
  quiz: [
    { q: "A stock trades at ₹600 with EPS of ₹30. Its P/E ratio is:", o: ["18", "20", "30", "570"], a: 1, why: "P/E = 600 ÷ 30 = 20. You're paying 20 years of current earnings." },
    { q: "Company A: P/E 40, earnings growth 40%. Company B: P/E 15, growth 5%. By PEG, which looks cheaper?", o: ["A (PEG 1)", "B (PEG 3)", "They are equal", "Cannot compare"], a: 0, why: "PEG = P/E ÷ growth. A: 40/40 = 1; B: 15/5 = 3. A is cheaper relative to its growth — if that growth lasts." },
    { q: "Net profit keeps rising, but operating cash flow has been negative for three years. This suggests:", o: ["Excellent health", "Possible aggressive accounting or cash trapped in receivables", "A high dividend is coming", "Low debt"], a: 1, why: "Profit that never turns into cash is a classic red flag." },
    { q: "Which metric best compares two firms with very different debt levels?", o: ["P/E", "EV/EBITDA", "Dividend yield", "Share price"], a: 1, why: "Enterprise value includes debt, so EV/EBITDA neutralises differences in capital structure." },
    { q: "What does 'margin of safety' mean?", o: ["Keeping a stop-loss", "Buying only when price is well below your estimate of value", "Holding cash in a savings account", "Diversifying across 50 stocks"], a: 1, why: "Graham's principle: a gap between price and value absorbs your inevitable estimation errors." },
    { q: "A company's ROE jumped from 14% to 22%, but its debt-to-equity rose from 0.2 to 2.0. What's the likely cause?", o: ["Better products", "Leverage — more debt, less equity", "Lower taxes", "A stock split"], a: 1, why: "Leverage raises ROE mechanically. Check ROCE and debt to see the real picture." }
  ],
  sources: [
    { type: "Book", title: "The Intelligent Investor", by: "Benjamin Graham (with Jason Zweig's commentary)", note: "The foundation of value investing; chapters 8 and 20 are essential." },
    { type: "Book", title: "Common Stocks and Uncommon Profits", by: "Philip Fisher", note: "The '15 points' checklist for judging business quality." },
    { type: "Book", title: "Coffee Can Investing", by: "Saurabh Mukherjea et al.", note: "An Indian framework for finding consistent compounders." },
    { type: "Book", title: "Financial Shenanigans", by: "Howard Schilit", note: "How companies manipulate numbers — and how to catch them." },
    { type: "Course", title: "MIT 15.535 Business Analysis Using Financial Statements", by: "MIT OpenCourseWare", url: "https://ocw.mit.edu/search/?q=15.535", note: "Reading and analysing statements at business-school level." },
    { type: "Website", title: "Zerodha Varsity — Fundamental Analysis", by: "Zerodha", url: "https://zerodha.com/varsity/module/fundamental-analysis/", note: "Walks through an Indian annual report and a full DCF." },
    { type: "Website", title: "Aswath Damodaran — Valuation", by: "NYU Stern", url: "https://pages.stern.nyu.edu/~adamodar/", note: "The 'Dean of Valuation'; free lectures, spreadsheets and data." },
    { type: "Tool", title: "Screener.in", by: "Free stock screener for Indian companies", url: "https://www.screener.in/", note: "Ten years of financials and ratios for every listed Indian company." }
  ]
});
