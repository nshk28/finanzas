FIN.modules.push({
  id: "markets", num: 6, phase: "II",
  title: "How Markets Work",
  summary: "Types of financial markets, who trades in them, and how a price is actually discovered.",
  lede: "A market is just a place — physical or digital — where buyers and sellers agree on a price. Behind every number on a ticker is a queue of orders, a matching engine and a lot of human emotion.",
  time: "45 min", level: "Beginner",
  objectives: [
    "Map the different financial markets: money, capital, forex, commodities, derivatives",
    "Identify the main participants and India's market infrastructure",
    "Understand the order book, bid–ask spread, and market vs limit orders",
    "Explain what 'efficient markets' means — and its limits"
  ],
  body: `
<h2>The family of financial markets</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Market</th><th>What's traded</th><th>Example in India</th></tr></thead>
  <tbody>
    <tr><td>Money market</td><td>Very short-term debt (overnight to 1 year)</td><td>Treasury bills, commercial paper, call money</td></tr>
    <tr><td>Capital market — equity</td><td>Shares of companies</td><td>NSE, BSE</td></tr>
    <tr><td>Capital market — debt</td><td>Long-term bonds</td><td>Government securities (G-secs), corporate bonds</td></tr>
    <tr><td>Foreign exchange (forex)</td><td>Currencies</td><td>USD/INR — the world's largest market overall (~$7.5 trillion a day globally)</td></tr>
    <tr><td>Commodities</td><td>Gold, crude oil, metals, agricultural goods</td><td>MCX, NCDEX</td></tr>
    <tr><td>Derivatives</td><td>Contracts whose value derives from another asset: futures, options, swaps</td><td>Nifty & Bank Nifty options on NSE — the most traded in the world by contract count</td></tr>
  </tbody>
</table></div>
<p>The capital market has two halves. In the <strong>primary market</strong>, companies and governments sell <em>new</em> securities to raise money (an IPO is the classic example). In the <strong>secondary market</strong>, investors trade existing securities among themselves — the company gets nothing directly, but a liquid secondary market is what makes people willing to buy in the primary market at all.</p>

<h2>Who's in the market</h2>
<div class="grid-2">
  <div class="card"><span class="tag">Retail</span><h4>Individual investors</h4><p>People like you, investing through brokers (Zerodha, Groww, Upstox) or mutual funds. India has 10+ crore demat accounts.</p></div>
  <div class="card"><span class="tag">DIIs</span><h4>Domestic institutions</h4><p>Mutual funds, LIC and insurers, pension funds (EPFO, NPS). Monthly SIP flows give them steady buying power.</p></div>
  <div class="card"><span class="tag">FPIs / FIIs</span><h4>Foreign investors</h4><p>Global funds investing in India. Their buying or selling often sets the market's direction in the short term.</p></div>
  <div class="card"><span class="tag">Liquidity</span><h4>Market makers & HFTs</h4><p>Firms that continuously quote both buy and sell prices, earning the spread; high-frequency traders use algorithms.</p></div>
</div>

<h3>The plumbing (India)</h3>
<ol class="steps">
  <li><strong>SEBI</strong> — the Securities and Exchange Board of India, the regulator. Writes the rules, punishes fraud.</li>
  <li><strong>Exchanges</strong> — NSE (National Stock Exchange, 1992) and BSE (Bombay Stock Exchange, 1875 — Asia's oldest). They run the matching engines.</li>
  <li><strong>Brokers</strong> — your gateway; they route your orders to the exchange.</li>
  <li><strong>Clearing corporations</strong> — NSE Clearing, ICCL. They guarantee every trade settles even if one side defaults.</li>
  <li><strong>Depositories</strong> — NSDL and CDSL hold your shares electronically in your <em>demat</em> account.</li>
  <li><strong>Settlement</strong> — India moved to <strong>T+1</strong> settlement in 2023: you get shares (and sellers get cash) one working day after the trade, one of the fastest cycles in the world.</li>
</ol>

<h2>How a price is born: the order book</h2>
<p>A stock exchange is an enormous, continuous auction. Every buy order (a <strong>bid</strong>) and sell order (an <strong>ask</strong> or <strong>offer</strong>) waits in an <strong>order book</strong>. The highest bid and lowest ask face each other; the gap between them is the <strong>spread</strong>. A trade happens when someone is willing to cross that gap.</p>
<figure data-chart="ob"></figure>
<div class="grid-2">
  <div class="card"><span class="tag">Market order</span><h4>"Buy now, whatever the price"</h4><p>Executes immediately against the best available orders. Guarantees execution, not price. Risk: slippage in thin markets.</p></div>
  <div class="card"><span class="tag">Limit order</span><h4>"Buy only at ₹X or better"</h4><p>Waits in the book until someone meets your price. Guarantees price, not execution.</p></div>
</div>
<p>Other useful order types: a <strong>stop-loss</strong> order turns into a sell when the price falls to a trigger level, capping your loss; a <strong>GTT</strong> (good-till-triggered) order sits for up to a year until a condition is met.</p>

<h2>Why prices move</h2>
<p>In the short run, price moves when one side is more eager than the other. If buyers keep accepting the ask, the price climbs level by level; if sellers keep hitting the bid, it falls. Eagerness is driven by:</p>
<ul>
  <li><strong>News and fundamentals</strong> — earnings, interest-rate decisions, policy changes, wars.</li>
  <li><strong>Flows</strong> — FPI selling, SIP inflows, index rebalancing, large funds entering or exiting.</li>
  <li><strong>Sentiment</strong> — fear and greed. Ben Graham's "Mr. Market" is a moody business partner who offers to buy or sell every day at wildly different prices depending on his mood. You don't have to accept his offers.</li>
</ul>
<div class="grid-2">
  <div class="card"><span class="tag" style="color:var(--up)">Bull market</span><h4>Rising prices, optimism</h4><p>Often defined as a 20%+ rise from a low. The bull attacks by thrusting its horns up.</p></div>
  <div class="card"><span class="tag" style="color:var(--down)">Bear market</span><h4>Falling prices, pessimism</h4><p>A 20%+ fall from a peak. The bear swipes its paws down. A 10% fall is a "correction".</p></div>
</div>

<h2>Are markets efficient?</h2>
<p>The <strong>Efficient Market Hypothesis</strong> (Eugene Fama, 1970) says prices already reflect all available information, so you can't consistently beat the market except by luck or by taking more risk. Evidence for it: most active fund managers underperform their index over long periods (S&P's SPIVA reports show this year after year, in India too).</p>
<p>Evidence against it: bubbles and crashes (Modules 13–14) show prices can wander far from value, and behavioural economists (Daniel Kahneman, Robert Shiller, Richard Thaler) documented systematic human biases — overconfidence, herding, loss aversion. A practical middle view: <em>markets are usually efficient, sometimes wildly not, and it's very hard to know which moment you're in.</em></p>

<div class="callout warn"><h5>Circuit breakers</h5><p>To stop panic spirals, Indian exchanges halt index trading if the Nifty or Sensex moves 10%, 15% or 20% in a day. Individual stocks have price bands (2%, 5%, 10%, 20%). Market-wide halts were triggered in March 2020 during the COVID crash.</p></div>
`,
  charts: {
    ob: { type: "orderBook", title: "Interactive order book", subtitle: "A simplified book for one stock. Sellers (asks) on the left, buyers (bids) on the right.",
      caption: "Asks are listed from highest to lowest, so the best ask (lowest price a seller accepts) is at the bottom of the left table. The best bid (highest a buyer will pay) is at the top of the right table. A market buy 'eats' asks starting from the cheapest; when a level is used up, it moves to the next, more expensive one — that's how buying pressure pushes prices up." }
  },
  terms: [
    ["Primary market", "Where new securities are issued and sold for the first time (e.g. IPOs)."],
    ["Secondary market", "Where existing securities trade between investors."],
    ["Money market", "Market for short-term borrowing and lending, up to one year."],
    ["Derivative", "A contract whose value depends on an underlying asset — futures, options, swaps."],
    ["Order book", "The live list of all outstanding buy and sell orders for a security."],
    ["Bid / Ask", "The highest price buyers offer / the lowest price sellers accept."],
    ["Spread", "The difference between the best ask and best bid; a cost of trading."],
    ["Market order", "An order to trade immediately at the best available price."],
    ["Limit order", "An order to trade only at a specified price or better."],
    ["Stop-loss", "An order that triggers a sale when the price falls to a set level."],
    ["Slippage", "The difference between expected and actual execution price."],
    ["Demat account", "Electronic account that holds your shares, maintained by NSDL or CDSL."],
    ["T+1", "Settlement one trading day after the trade date."],
    ["Bull / bear market", "A sustained rise / fall in prices, typically 20% or more."],
    ["Efficient Market Hypothesis", "The theory that prices fully reflect all available information."],
    ["SEBI", "Securities and Exchange Board of India, the markets regulator."]
  ],
  quiz: [
    { q: "A company raises money by selling new shares to the public in an IPO. This happens in the…", o: ["Secondary market", "Primary market", "Money market", "Forex market"], a: 1, why: "New issues are sold in the primary market. Later trading between investors is the secondary market." },
    { q: "The best bid is ₹199.50 and the best ask is ₹200.00. What is the spread?", o: ["₹0.50", "₹199.75", "₹399.50", "₹200.00"], a: 0, why: "Spread = best ask − best bid = 200.00 − 199.50 = ₹0.50." },
    { q: "You want to buy only if the price drops to ₹950. You should place a:", o: ["Market order", "Limit order at ₹950", "Stop-loss sell order", "Short sell"], a: 1, why: "A limit buy order executes only at your price or lower." },
    { q: "Who holds your shares electronically in India?", o: ["SEBI", "Your broker's bank", "Depositories — NSDL or CDSL", "The RBI"], a: 2, why: "Depositories hold securities in demat form; your broker is a participant that connects you to them." },
    { q: "A market buy order for a large quantity in a thinly traded stock will most likely:", o: ["Execute at exactly the last price", "Push the price up and suffer slippage", "Lower the price", "Be rejected automatically"], a: 1, why: "It consumes several ask levels at progressively higher prices, raising the average price paid." },
    { q: "According to the Efficient Market Hypothesis, why do most active funds fail to beat the index over time?", o: ["They are not allowed to", "Prices already reflect available information, and fees eat returns", "Index funds have insider information", "Because of T+1 settlement"], a: 1, why: "If information is already priced in, beating the market consistently is extremely hard — and active fees make it harder." }
  ],
  sources: [
    { type: "Course", title: "Financial Markets (ECON 252)", by: "Robert Shiller — Open Yale Courses", url: "https://oyc.yale.edu/economics/econ-252", note: "Lectures on market structure, efficient markets and behavioural finance." },
    { type: "Website", title: "Zerodha Varsity — Introduction to Stock Markets", by: "Zerodha", url: "https://zerodha.com/varsity/module/introduction-to-stock-markets/", note: "India-specific walkthrough of participants, orders and settlement." },
    { type: "Book", title: "The Intelligent Investor", by: "Benjamin Graham", note: "Chapter 8 introduces Mr. Market — read it twice." },
    { type: "Book", title: "Thinking, Fast and Slow", by: "Daniel Kahneman", note: "The psychology behind market biases." },
    { type: "Book", title: "Flash Boys", by: "Michael Lewis", note: "A gripping story about order books, speed and high-frequency trading." },
    { type: "Website", title: "NSE Investor Education", by: "National Stock Exchange of India", url: "https://www.nseindia.com/", note: "Official explanations of order types, circuit breakers, settlement." }
  ]
});
