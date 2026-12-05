FIN.modules.push({
  id: "trading", num: 10, phase: "III",
  title: "Investing vs Trading",
  summary: "Every way to participate in markets — investing styles, all major trading styles, derivatives — and the odds of each.",
  lede: "Investing is owning businesses and letting time work. Trading is profiting from price movements and racing other traders. Both are legitimate — but they are different games with very different odds.",
  time: "65 min", level: "Intermediate",
  objectives: [
    "Distinguish investing, trading, speculation and gambling",
    "Describe the main investing styles: value, growth, index, dividend, momentum",
    "Describe every major trading style, from scalping to algorithmic and arbitrage",
    "Understand futures, options, margin and short selling at a basic level",
    "Know what the data says about retail trading success"
  ],
  body: `
<h2>Four different activities</h2>
<div class="table-wrap"><table>
  <thead><tr><th></th><th>Investing</th><th>Trading</th><th>Speculation</th><th>Gambling</th></tr></thead>
  <tbody>
    <tr><td>Basis</td><td>Business value</td><td>Price behaviour</td><td>A big uncertain bet</td><td>Pure chance</td></tr>
    <tr><td>Horizon</td><td>Years to decades</td><td>Seconds to months</td><td>Variable</td><td>Instant</td></tr>
    <tr><td>Return source</td><td>Company growth, dividends</td><td>Other traders' mistakes, momentum</td><td>Being right on a rare outcome</td><td>None (house edge)</td></tr>
    <tr><td>Is it positive-sum?</td><td>Yes — businesses create wealth</td><td>Roughly zero-sum before costs; negative after</td><td>Varies</td><td>Negative-sum</td></tr>
  </tbody>
</table></div>
<p>The critical insight: the stock market as a whole is a <strong>positive-sum</strong> game over the long term, because companies generate profits. Short-term trading is close to <strong>zero-sum</strong> — every rupee one trader wins, another loses — and after brokerage, taxes and spreads it becomes <strong>negative-sum</strong>. To win at trading, you must be consistently better than the professionals and algorithms on the other side.</p>

<figure data-chart="horizon"></figure>

<h2>Investing styles</h2>
<div class="grid-2">
  <div class="card"><span class="tag">Passive</span><h4>Index investing</h4><p>Buy the whole market via index funds/ETFs, hold forever, rebalance occasionally. Lowest cost; beats most active managers. Champion: John Bogle (Vanguard).</p></div>
  <div class="card"><span class="tag">Value</span><h4>Value investing</h4><p>Buy companies trading below intrinsic value, with a margin of safety. Graham, Buffett, India's Parag Parikh.</p></div>
  <div class="card"><span class="tag">Growth</span><h4>Growth investing</h4><p>Pay up for companies growing earnings fast for many years. Philip Fisher, Peter Lynch. Risk: overpaying.</p></div>
  <div class="card"><span class="tag">Quality</span><h4>Quality / GARP</h4><p>High ROCE, low debt, durable moats; "growth at a reasonable price". Popular in India for consumer and financial compounders.</p></div>
  <div class="card"><span class="tag">Income</span><h4>Dividend investing</h4><p>Mature companies with steady, rising dividends — PSUs, utilities, FMCG. Suits those needing income.</p></div>
  <div class="card"><span class="tag">Contrarian</span><h4>Contrarian / deep value</h4><p>Buy what everyone hates, sell what everyone loves. Needs patience and a strong stomach.</p></div>
</div>
<p>Plus <strong>asset allocation</strong> — the decision of how much to put in equity vs debt vs gold — which research suggests explains most of the variation in a portfolio's results over time. Rebalancing back to target weights forces you to sell high and buy low.</p>

<h2>Trading styles — the complete map</h2>
<p>Trading styles are mostly defined by <strong>how long a position is held</strong>:</p>
<div class="spectrum">
  <div class="bar">
    <div class="pt" style="left:3%"><span>HFT<small>microseconds</small></span></div>
    <div class="pt" style="left:14%"><span>Scalping<small>seconds–minutes</small></span></div>
    <div class="pt" style="left:30%"><span>Intraday<small>within a day</small></span></div>
    <div class="pt" style="left:48%"><span>Swing<small>days–weeks</small></span></div>
    <div class="pt" style="left:66%"><span>Positional<small>weeks–months</small></span></div>
    <div class="pt" style="left:82%"><span>Investing<small>years</small></span></div>
    <div class="pt" style="left:96%"><span>Buy & hold<small>decades</small></span></div>
  </div>
  <div class="ends"><span>More noise, more costs, more screen time</span><span>More signal, less effort</span></div>
</div>
<div class="table-wrap"><table>
  <thead><tr><th>Style</th><th>How it works</th><th>Who does it well</th></tr></thead>
  <tbody>
    <tr><td>Scalping</td><td>Dozens–hundreds of trades a day, capturing tiny moves of a few paise or ticks</td><td>Firms with lowest costs and fastest execution</td></tr>
    <tr><td>Intraday / day trading</td><td>Open and close all positions within the same session; no overnight risk</td><td>Disciplined traders with strict stop-losses; most retail lose</td></tr>
    <tr><td>Swing trading</td><td>Hold days to weeks to capture a "swing" within a trend, often using technicals</td><td>Part-time traders with a tested system</td></tr>
    <tr><td>Positional trading</td><td>Hold weeks to months riding a major trend or theme</td><td>Traders combining fundamentals and technicals</td></tr>
    <tr><td>Momentum / trend following</td><td>Buy what's rising, sell what's falling, on the evidence that trends persist for a while</td><td>Systematic funds (CTAs); momentum is a documented "factor"</td></tr>
    <tr><td>Breakout trading</td><td>Enter when price breaks above resistance or below support with volume</td><td>Traders with fast execution and tight risk rules</td></tr>
    <tr><td>Mean reversion</td><td>Bet that stretched prices snap back toward an average</td><td>Quant funds; works in ranges, fails in strong trends</td></tr>
    <tr><td>News / event-driven</td><td>Trade on earnings, mergers, policy announcements, index inclusions</td><td>Hedge funds with research edge and speed</td></tr>
    <tr><td>Arbitrage</td><td>Exploit price differences for the same asset: NSE vs BSE, cash vs futures</td><td>Institutions; margins are razor-thin. Arbitrage mutual funds do this for you</td></tr>
    <tr><td>Pairs / statistical arbitrage</td><td>Long one stock, short a related one (e.g. two banks) when their spread diverges</td><td>Quant funds</td></tr>
    <tr><td>Algorithmic / quant</td><td>Rules coded into computers; trades executed automatically</td><td>Firms like Renaissance, Citadel, Jane Street</td></tr>
    <tr><td>High-frequency trading</td><td>Ultra-fast algorithms co-located at exchanges, market making and latency arbitrage</td><td>Only specialised firms</td></tr>
    <tr><td>Options trading</td><td>Buying/selling calls and puts — for directional bets, income (option writing) or hedging</td><td>Hedgers and well-capitalised sellers; option buyers mostly lose</td></tr>
    <tr><td>Futures trading</td><td>Leveraged bets on index/stock/commodity direction via futures contracts</td><td>Hedgers and professionals</td></tr>
    <tr><td>Short selling</td><td>Sell borrowed shares now, buy back later at (hopefully) lower price</td><td>Activist short sellers like Hindenburg; unlimited risk</td></tr>
    <tr><td>Carry trade</td><td>Borrow in a low-rate currency (yen), invest in a high-rate one</td><td>Macro funds — until it violently unwinds (Aug 2024)</td></tr>
    <tr><td>Margin trading (MTF)</td><td>Buy stocks partly with money borrowed from the broker</td><td>Amplifies whatever skill (or lack of it) you have</td></tr>
    <tr><td>Copy / social trading</td><td>Copying trades of others, "tips" from Telegram/YouTube</td><td>Mostly the people selling the tips. Beware of pump-and-dump</td></tr>
  </tbody>
</table></div>
<p>The same styles apply across asset classes: <strong>equity</strong>, <strong>forex</strong> (currency pairs), <strong>commodities</strong> (gold, crude on MCX), and <strong>crypto</strong> (24×7, largely unregulated in India).</p>

<h2>Derivatives in plain language</h2>
<dl class="def">
  <dt>Futures</dt><dd>A contract to buy or sell an asset at a fixed price on a future date. You put up only a margin (say 15%), so it's leveraged: a 2% move in Nifty can be a ~13% move in your capital.</dd>
  <dt>Call option</dt><dd>The <em>right</em> (not obligation) to <strong>buy</strong> at a set strike price before expiry. You pay a premium. Profitable if price rises enough above strike + premium.</dd>
  <dt>Put option</dt><dd>The right to <strong>sell</strong> at the strike price. Works like insurance against a fall.</dd>
  <dt>Option premium</dt><dd>The price of an option. It decays as expiry approaches (<em>theta</em>), which is why most bought options expire worthless.</dd>
  <dt>Hedging</dt><dd>Using derivatives to reduce risk — a farmer selling wheat futures, or a portfolio owner buying Nifty puts before an event.</dd>
</dl>

<div class="callout warn"><h5>What the data says</h5><p>SEBI's September 2024 study found that about <strong>93% of over 1 crore individual F&O traders lost money</strong> between FY22 and FY24, with aggregate losses of about ₹1.8 lakh crore. An earlier SEBI study found most intraday cash traders also lost money. Meanwhile, proprietary firms and FPIs made large profits on the other side. If you trade, treat it as a skill to learn with small amounts, keep a journal, and never risk money you need.</p></div>

<h2>Risk management: what separates survivors</h2>
<ul>
  <li><strong>Position sizing</strong> — risk no more than 1–2% of capital on any single trade.</li>
  <li><strong>Stop-losses</strong> — decide your exit before you enter.</li>
  <li><strong>Risk–reward</strong> — aim for setups where potential gain is at least 2× potential loss.</li>
  <li><strong>Expectancy</strong> — (win rate × average win) − (loss rate × average loss) must be positive <em>after costs</em>.</li>
  <li><strong>Avoid leverage</strong> until you're consistently profitable without it.</li>
</ul>
<div class="formula">Expectancy per trade = (Win% × Avg win) − (Loss% × Avg loss) − Costs</div>
`,
  charts: {
    horizon: { type: "columns", title: "Time is the investor's edge", subtitle: "Approximate share of rolling periods in which the Sensex delivered a positive return, by holding period",
      suffix: "%", max: 100, items: [["1 day", 53, "#e07a7a"], ["1 month", 58, "#e07a7a"], ["1 year", 72, "#c9a96a"], ["3 years", 82, "#c9a96a"], ["5 years", 89, "#74c69d"], ["10 years", 96, "#74c69d"], ["15 years", 100, "#74c69d"]],
      caption: "Over a single day the market is barely better than a coin flip. Stretch the holding period and the odds of a positive outcome rise sharply, because long-run earnings growth overwhelms short-run noise. Traders operate on the left of this chart; investors on the right.",
      source: "Rounded, illustrative figures based on historical rolling returns of the BSE Sensex; exact values depend on the period studied. Past patterns don't guarantee future results." }
  },
  terms: [
    ["Zero-sum game", "A situation where one participant's gain equals another's loss."],
    ["Index investing", "Passively owning all stocks in an index via low-cost funds."],
    ["Value investing", "Buying securities below their estimated intrinsic value."],
    ["Growth investing", "Buying companies expected to grow earnings faster than average."],
    ["Asset allocation", "Dividing a portfolio among asset classes like equity, debt and gold."],
    ["Rebalancing", "Restoring a portfolio to target weights by selling winners and buying laggards."],
    ["Scalping", "Very short-term trading capturing tiny price moves many times a day."],
    ["Intraday trading", "Opening and closing positions within the same trading day."],
    ["Swing trading", "Holding positions for days to weeks to capture price swings."],
    ["Momentum", "The tendency of rising (falling) assets to keep rising (falling) for a while."],
    ["Mean reversion", "The tendency of prices to return to an average after extreme moves."],
    ["Arbitrage", "Profiting from price differences of the same asset in different markets."],
    ["Short selling", "Selling borrowed shares to profit from a decline."],
    ["Futures", "Contracts to buy/sell an asset at a set price on a future date."],
    ["Call / put option", "The right to buy / sell an asset at a strike price before expiry."],
    ["Theta", "The rate at which an option's value decays with time."],
    ["Carry trade", "Borrowing in a low-interest currency to invest in a higher-yielding one."],
    ["F&O", "Futures and Options — India's derivatives segment."],
    ["Expectancy", "Average profit or loss per trade, accounting for win rate and payoffs."]
  ],
  quiz: [
    { q: "Why is short-term trading described as 'negative-sum after costs'?", o: ["Because markets always fall", "Gains and losses between traders roughly cancel, and brokerage, taxes and spreads are subtracted", "Because SEBI taxes losses", "Because only institutions can profit"], a: 1, why: "Before costs it's roughly zero-sum; costs push the average trader below zero." },
    { q: "A trader buys and sells the same stock within minutes, dozens of times a day, for tiny gains. This is:", o: ["Swing trading", "Positional trading", "Scalping", "Value investing"], a: 2, why: "Scalping targets very small moves with very many trades." },
    { q: "You own shares and fear a market fall before an election. Which instrument acts like insurance?", o: ["Buying a call option", "Buying a put option", "Buying futures", "Margin trading"], a: 1, why: "A put gains value when prices fall, offsetting losses on your shares — a hedge." },
    { q: "Buying Reliance on NSE at ₹2,500.00 and simultaneously selling on BSE at ₹2,500.40 is:", o: ["Momentum trading", "Arbitrage", "Short selling", "Value investing"], a: 1, why: "Exploiting a price difference for the same asset across markets is arbitrage." },
    { q: "Per SEBI's 2024 study, roughly what share of individual F&O traders lost money (FY22–FY24)?", o: ["About 30%", "About 50%", "About 70%", "About 93%"], a: 3, why: "Around 93% of over 1 crore individual traders lost money, about ₹1.8 lakh crore in aggregate." },
    { q: "A system wins 40% of trades averaging ₹3,000, and loses 60% averaging ₹1,500. Ignoring costs, expectancy per trade is:", o: ["−₹300", "+₹300", "+₹1,200", "₹0"], a: 1, why: "0.4 × 3,000 − 0.6 × 1,500 = 1,200 − 900 = +₹300. A low win rate can still be profitable with good risk–reward." }
  ],
  sources: [
    { type: "Book", title: "The Little Book of Common Sense Investing", by: "John C. Bogle", note: "The case for index funds, from the man who invented them." },
    { type: "Book", title: "Market Wizards", by: "Jack D. Schwager", note: "Interviews with top traders — notice how obsessed they all are with risk control." },
    { type: "Book", title: "Options, Futures, and Other Derivatives", by: "John C. Hull", note: "The standard derivatives textbook, for when you're ready." },
    { type: "Book", title: "Trading in the Zone", by: "Mark Douglas", note: "The psychology of trading: discipline and probabilistic thinking." },
    { type: "Course", title: "MIT 18.S096 Topics in Mathematics with Applications in Finance", by: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/", note: "Advanced: the maths behind quant trading, from practitioners at Morgan Stanley." },
    { type: "Website", title: "Zerodha Varsity — Futures Trading & Options Theory", by: "Zerodha", url: "https://zerodha.com/varsity/", note: "Modules 4–6 explain derivatives with Indian examples." },
    { type: "Paper", title: "SEBI study on profit & loss of individual F&O traders", by: "Securities and Exchange Board of India (2024)", url: "https://www.sebi.gov.in/", note: "Search 'F&O study' on the SEBI site for the full report." }
  ]
});
