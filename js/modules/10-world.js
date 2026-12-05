FIN.modules.push({
  id: "world", num: 11, phase: "IV",
  title: "The World Map of Markets",
  summary: "The countries that move global finance, how their markets work, and the channels through which they reach India.",
  lede: "When the Fed speaks in Washington, oil spikes in the Gulf, or China's factories slow, the Nifty feels it within hours. India is a big economy plugged into a global system.",
  time: "55 min", level: "Beginner → Intermediate",
  objectives: [
    "Identify the most important economies and financial centres",
    "Know each major market's exchange, benchmark index and central bank",
    "Explain the six channels through which global events reach Indian markets",
    "Build a 'global cues' morning checklist"
  ],
  body: `
<h2>The map</h2>
<p>Highlighted countries are the ones worth knowing first. Gold dots mark the major financial centres. Click a country.</p>
<figure data-chart="map"></figure>

<h2>Who's biggest</h2>
<figure data-chart="mcap"></figure>
<p>The United States alone accounts for roughly half of the world's stock-market value — more than the next nine countries combined. This is why Module 12 is devoted entirely to it. India has climbed into the global top five by market capitalisation, overtaking Hong Kong in 2024.</p>

<h2>The key players, in one line each</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Country</th><th>Why it matters to markets</th></tr></thead>
  <tbody>
    <tr><td>United States</td><td>Largest economy and stock market; issuer of the world's reserve currency; the Fed sets the global cost of money.</td></tr>
    <tr><td>China</td><td>World's factory and second-largest economy; drives demand for metals and commodities; India's largest source of imports.</td></tr>
    <tr><td>Eurozone (Germany, France)</td><td>A single currency for 20 countries; the European Central Bank (ECB) sets rates; a major buyer of Indian IT and goods.</td></tr>
    <tr><td>Japan</td><td>Third-largest stock market; decades of near-zero rates made the yen the world's favourite funding currency for carry trades.</td></tr>
    <tr><td>United Kingdom</td><td>London is the world's biggest forex trading centre and a hub for insurance and global banking.</td></tr>
    <tr><td>Saudi Arabia & Gulf (UAE)</td><td>Saudi Arabia leads OPEC+, which influences oil prices; the Gulf is home to ~9 million Indians and the largest source of remittances.</td></tr>
    <tr><td>Russia</td><td>Major oil, gas, wheat and fertiliser exporter; since 2022, a key discounted crude supplier to India.</td></tr>
    <tr><td>Switzerland & Singapore</td><td>Wealth management and banking hubs; Singapore is a major channel for foreign investment into India.</td></tr>
    <tr><td>Taiwan & South Korea</td><td>The semiconductor heart of the world (TSMC, Samsung); key emerging-market peers competing with India for foreign capital.</td></tr>
  </tbody>
</table></div>

<h2>Six channels: how the world reaches India</h2>
<div class="grid-2">
  <div class="card"><span class="tag">01 · Interest rates</span><h4>The Fed and the dollar</h4><p>When US rates rise, US bonds pay more risk-free. Foreign investors pull money from emerging markets like India, the rupee weakens, and the Nifty often falls. The RBI may have to keep rates higher too.</p></div>
  <div class="card"><span class="tag">02 · Oil</span><h4>Crude prices</h4><p>India imports about 85% of its crude oil. Higher oil widens the trade deficit, weakens the rupee, raises inflation and hurts paint, airline and tyre companies; helps oil producers.</p></div>
  <div class="card"><span class="tag">03 · Capital flows</span><h4>FPI money</h4><p>Foreign portfolio investors own a large chunk of Indian large caps. Global risk-off moods (war, crisis) make them sell emerging markets first.</p></div>
  <div class="card"><span class="tag">04 · Trade</span><h4>Exports and IT services</h4><p>The US is India's largest export market. A US slowdown hurts Indian IT firms (TCS, Infosys) which earn much of their revenue there. US tariffs directly hit exporters.</p></div>
  <div class="card"><span class="tag">05 · Commodities & China</span><h4>Metals and supply chains</h4><p>Chinese demand sets prices for steel, copper and aluminium — moving Tata Steel, Hindalco, Vedanta. Chinese overcapacity can flood India with cheap imports. "China+1" sourcing benefits Indian manufacturing.</p></div>
  <div class="card"><span class="tag">06 · Sentiment & geopolitics</span><h4>Risk-on / risk-off</h4><p>Wars, pandemics and financial crises cause global sell-offs. Correlations between markets spike in a crisis — diversification helps less exactly when you need it.</p></div>
</div>

<div class="callout india"><h5>India's own strengths</h5><p>India is less export-dependent than many Asian economies (exports are ~20% of GDP vs much more for, say, Vietnam), so domestic consumption cushions global shocks. Growing domestic SIP flows — well over ₹25,000 crore a month — mean Indian investors increasingly offset foreign selling. In 2024, domestic institutions bought heavily even as FPIs sold.</p></div>

<h2>Time zones: the global relay</h2>
<p>Markets hand off to each other around the clock. Asian markets open first (Tokyo, Seoul, Hong Kong, Shanghai), India opens at 9:15 IST, Europe opens around 12:30–13:30 IST, and the US trades from about 19:00/20:00 to 01:30/02:30 IST (depending on US daylight saving). That's why Indian markets react in the morning to what happened in the US overnight.</p>

<h3>Your morning "global cues" checklist</h3>
<ol class="steps">
  <li><strong>GIFT Nifty</strong> (traded at GIFT City, Gujarat) — an early indicator of how the Nifty may open.</li>
  <li><strong>US close</strong> — S&P 500 and Nasdaq from last night.</li>
  <li><strong>Asian markets</strong> — Nikkei, Hang Seng, Kospi this morning.</li>
  <li><strong>Brent crude</strong> — above or below where it was yesterday?</li>
  <li><strong>US 10-year Treasury yield and the Dollar Index (DXY)</strong> — rising usually means pressure on emerging markets.</li>
  <li><strong>USD/INR</strong> and <strong>FPI/DII flow data</strong> from the previous session.</li>
</ol>
`,
  charts: {
    map: { type: "worldMap", title: "Where global finance lives", subtitle: "Highlighted: key economies · Dots: financial centres · Click to explore",
      caption: "India is shown in green. Use the panel below the map for each country's exchange, index, central bank, and its link to India.",
      hubs: [["New York", 40.71, -74.0], ["Chicago", 41.88, -87.63], ["London", 51.5, -0.12], ["Frankfurt", 50.11, 8.68], ["Zurich", 47.37, 8.54], ["Dubai", 25.2, 55.27], ["Mumbai", 19.07, 72.88], ["Singapore", 1.35, 103.82], ["Hong Kong", 22.3, 114.17], ["Shanghai", 31.23, 121.47], ["Tokyo", 35.68, 139.69], ["Sydney", -33.87, 151.21]],
      countries: {
        356: { name: "India", ex: "NSE, BSE", idx: "Nifty 50, Sensex", cb: "Reserve Bank of India", cur: "Rupee (₹, INR)", why: "Fastest-growing large economy, ~5th largest stock market. Young population, rising domestic investor base, strong services exports.", india: "Home. Watch the repo rate, CPI, FPI flows, monsoon and the Union Budget." },
        840: { name: "United States", ex: "NYSE, Nasdaq", idx: "S&P 500, Dow Jones, Nasdaq Composite", cb: "Federal Reserve", cur: "US Dollar ($, USD)", why: "About half of world stock-market value; the dollar is the reserve currency; US Treasuries are the global 'risk-free' benchmark.", india: "Fed rate moves drive FPI flows and the rupee. US is India's largest export market and the main client of Indian IT services." },
        156: { name: "China", ex: "Shanghai SE, Shenzhen SE", idx: "Shanghai Composite, CSI 300", cb: "People's Bank of China", cur: "Renminbi (¥, CNY)", why: "Second-largest economy; world's manufacturing hub; largest consumer of most commodities.", india: "India's largest source of imports (electronics, chemicals, solar). Chinese stimulus lifts metal stocks; slowdowns hit them. China+1 favours Indian manufacturing." },
        392: { name: "Japan", ex: "Tokyo Stock Exchange (JPX)", idx: "Nikkei 225, TOPIX", cb: "Bank of Japan", cur: "Yen (¥, JPY)", why: "Third-largest stock market. Decades of ultra-low rates made the yen a global funding currency.", india: "A major source of FDI (Delhi Metro, bullet train). When the BoJ hikes, yen carry trades unwind and global markets — including India — wobble (August 2024)." },
        826: { name: "United Kingdom", ex: "London Stock Exchange", idx: "FTSE 100", cb: "Bank of England", cur: "Pound sterling (£, GBP)", why: "London is the largest forex trading centre in the world and a global banking hub.", india: "Big investor in India; many Indian firms raise money or list bonds (masala bonds) in London." },
        276: { name: "Germany", ex: "Deutsche Börse (Frankfurt)", idx: "DAX", cb: "European Central Bank (ECB)", cur: "Euro (€, EUR)", why: "Europe's largest economy and industrial powerhouse; the ECB sets rates for the whole eurozone.", india: "Major trade partner for machinery and autos; eurozone demand matters for Indian IT and textiles exports." },
        250: { name: "France", ex: "Euronext Paris", idx: "CAC 40", cb: "European Central Bank (ECB)", cur: "Euro (€, EUR)", why: "Home to global luxury (LVMH) and energy giants; eurozone's second economy.", india: "Defence (Rafale) and energy partner; eurozone policy affects global risk appetite." },
        682: { name: "Saudi Arabia", ex: "Saudi Exchange (Tadawul)", idx: "TASI", cb: "Saudi Central Bank (SAMA)", cur: "Riyal (SAR)", why: "World's largest oil exporter and de facto leader of OPEC+; home of Saudi Aramco.", india: "Oil supply decisions affect India's import bill, inflation and rupee. Millions of Indian workers send remittances home." },
        784: { name: "United Arab Emirates", ex: "ADX, Dubai Financial Market", idx: "FTSE ADX General", cb: "Central Bank of the UAE", cur: "Dirham (AED)", why: "Gulf trade and finance hub; large sovereign wealth funds (ADIA, Mubadala).", india: "Largest source of remittances to India, top trading partner, and a big investor through sovereign funds. Rupee–dirham trade settlement is expanding." },
        643: { name: "Russia", ex: "Moscow Exchange", idx: "MOEX Russia Index", cb: "Bank of Russia", cur: "Ruble (RUB)", why: "Energy, wheat and fertiliser superpower; largely cut off from Western finance since 2022.", india: "Became India's top crude supplier at discounted prices after 2022; also a major defence supplier." },
        756: { name: "Switzerland", ex: "SIX Swiss Exchange", idx: "SMI", cb: "Swiss National Bank", cur: "Franc (CHF)", why: "Global wealth-management centre; the franc is a safe-haven currency.", india: "EFTA trade agreement (2024) brings investment commitments; Swiss banks long associated with offshore wealth." },
        124: { name: "Canada", ex: "Toronto Stock Exchange", idx: "S&P/TSX Composite", cb: "Bank of Canada", cur: "Canadian dollar (CAD)", why: "Commodity-rich economy; huge pension funds (CPPIB, CDPQ) invest globally.", india: "Canadian pension funds are among the largest investors in Indian infrastructure and roads." },
        76: { name: "Brazil", ex: "B3 (São Paulo)", idx: "Ibovespa", cb: "Banco Central do Brasil", cur: "Real (BRL)", why: "Largest Latin American economy; commodity exporter (iron ore, soybeans, oil).", india: "Fellow BRICS member and emerging-market peer competing for foreign capital." },
        410: { name: "South Korea", ex: "Korea Exchange", idx: "KOSPI", cb: "Bank of Korea", cur: "Won (KRW)", why: "Tech and manufacturing exporter (Samsung, Hyundai). Highly sensitive to global trade.", india: "Emerging-market peer; FPIs often rotate money between Korea, Taiwan and India." },
        158: { name: "Taiwan", ex: "Taiwan Stock Exchange", idx: "TAIEX", cb: "Central Bank of the Republic of China (Taiwan)", cur: "New Taiwan dollar (TWD)", why: "Makes most of the world's advanced chips via TSMC; a geopolitical flashpoint.", india: "India's semiconductor ambitions involve Taiwanese firms (e.g. PSMC with Tata). AI-boom flows into Taiwan can draw FPI money away from India." },
        36: { name: "Australia", ex: "ASX", idx: "S&P/ASX 200", cb: "Reserve Bank of Australia", cur: "Australian dollar (AUD)", why: "Commodity exporter (iron ore, coal, LNG) closely tied to China.", india: "Supplier of coal and critical minerals; ECTA trade agreement (2022)." }
      } },
    mcap: { type: "bars", title: "Stock-market value by country", subtitle: "Approximate total market capitalisation, US$ trillion (2025)",
      suffix: "T", prefix: "$", labelWidth: 150, items: [["United States", 62, "#86a8d8"], ["China", 13], ["Japan", 7], ["India", 5.2, "#74c69d"], ["Hong Kong", 5], ["United Kingdom", 3.5], ["Canada", 3.3], ["France", 3.2], ["Saudi Arabia", 2.6], ["Germany", 2.6]],
      caption: "Each bar is the combined value of all listed companies in that market. The US bar dwarfs the rest. India's bar is now comparable to Japan's second tier, and growing — but note these figures swing by trillions with markets and exchange rates.",
      source: "Approximate figures compiled from World Federation of Exchanges and exchange data; rounded and subject to change." }
  },
  terms: [
    ["Reserve currency", "A currency held in large amounts by central banks worldwide; today, mainly the US dollar."],
    ["OPEC+", "Oil-producing countries (led by Saudi Arabia and Russia) coordinating output."],
    ["ECB", "European Central Bank — sets monetary policy for the eurozone."],
    ["Dollar Index (DXY)", "Measures the US dollar against a basket of major currencies."],
    ["GIFT Nifty", "Nifty futures traded at GIFT City IFSC; an early indicator of Indian market openings."],
    ["Risk-on / risk-off", "Market moods: investors seeking returns vs fleeing to safety."],
    ["Emerging market", "A developing economy with growing but less mature financial markets (India, Brazil, etc.)."],
    ["Remittances", "Money sent home by workers abroad; India receives the most in the world."],
    ["China+1", "Corporate strategy of diversifying supply chains beyond China."],
    ["Safe haven", "Assets investors flock to in crises: US Treasuries, gold, Swiss franc, yen."]
  ],
  quiz: [
    { q: "The US Federal Reserve unexpectedly raises rates. The most likely short-term effect on India is:", o: ["FPIs buy more Indian stocks and the rupee strengthens", "FPIs sell Indian assets and the rupee weakens", "Oil prices fall sharply", "No effect"], a: 1, why: "Higher US yields attract capital back to the US, pulling money from emerging markets like India." },
    { q: "Crude oil jumps 30%. Which Indian sector is most likely to suffer?", o: ["Oil exploration (ONGC)", "Paints and airlines", "IT services", "Gold miners"], a: 1, why: "Paints use crude derivatives and airlines burn jet fuel; both see costs rise. Upstream producers like ONGC benefit." },
    { q: "Roughly what share of global stock-market value is in the US?", o: ["About 10%", "About 25%", "About half", "About 90%"], a: 2, why: "The US market is roughly half of world market capitalisation." },
    { q: "Which country is the largest source of remittances to India?", o: ["China", "Japan", "UAE", "Germany"], a: 2, why: "The UAE (and the Gulf region overall) is the largest source, followed by the US." },
    { q: "In August 2024, global markets fell sharply after Japan raised rates. Why?", o: ["Japanese exports collapsed", "Yen carry trades unwound as borrowing in yen became costlier", "Oil prices fell", "India raised taxes"], a: 1, why: "Investors had borrowed cheap yen to buy assets worldwide; a stronger yen and higher rates forced them to sell." },
    { q: "Which indicator gives an early signal of how the Nifty may open?", o: ["Shanghai Composite", "GIFT Nifty", "FTSE 100", "Bitcoin price"], a: 1, why: "GIFT Nifty trades nearly round the clock at GIFT City and reflects overnight sentiment." }
  ],
  sources: [
    { type: "Book", title: "Principles for Dealing with the Changing World Order", by: "Ray Dalio", note: "Why reserve currencies and empires rise and fall — US, China and beyond." },
    { type: "Book", title: "The Ascent of Money", by: "Niall Ferguson", note: "Chapter on 'Chimerica' — the US–China financial relationship." },
    { type: "Book", title: "India's Long Road", by: "Vijay Joshi", note: "A thoughtful account of India's economic development and global integration." },
    { type: "Course", title: "International Economics courses", by: "MIT OpenCourseWare", url: "https://ocw.mit.edu/search/?q=international%20economics", note: "Search OCW for international finance and trade courses." },
    { type: "Data", title: "World Federation of Exchanges statistics", by: "WFE", url: "https://www.world-exchanges.org/", note: "Market caps and trading volumes by exchange." },
    { type: "Data", title: "IMF World Economic Outlook", by: "International Monetary Fund", url: "https://www.imf.org/en/Publications/WEO", note: "Twice-yearly global growth forecasts by country." }
  ]
});
