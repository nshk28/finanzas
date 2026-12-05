FIN.modules.push({
  id: "crises", num: 14, phase: "V",
  title: "Crashes & Crises",
  summary: "1929, 1987, 1991, 1997, 2008, 2020 and more — what happened, why, how India was hit, and what changed afterward.",
  lede: "Crises are when the financial system's hidden fragilities — leverage, maturity mismatches, fraud, blind faith — are revealed all at once. Every major rule in finance today was written in the wreckage of one.",
  time: "80 min", level: "Intermediate",
  objectives: [
    "Explain the causes, triggers and consequences of the major financial crises",
    "Read crash charts: depth, speed, and time to recovery",
    "Understand India's own crises: 1991 balance of payments, IL&FS 2018",
    "Identify the common threads: leverage, liquidity, contagion and policy response"
  ],
  body: `
<h2>Crisis timeline</h2>
<div class="timeline">
  <div class="ev"><div class="yr">1929–1933</div><h4>The Wall Street Crash & Great Depression</h4><p>Stocks bought on margin collapse; banks fail by the thousand; world trade shrinks by two-thirds.</p></div>
  <div class="ev"><div class="yr">1971 · 1973</div><h4>Nixon shock and the oil shock</h4><p>End of the dollar's gold link, then OPEC's oil embargo quadruples oil prices. A decade of "stagflation" — high inflation and weak growth.</p></div>
  <div class="ev"><div class="yr">19 Oct 1987</div><h4>Black Monday</h4><p>The Dow falls 22.6% in one day — still the largest one-day percentage drop. Automated "portfolio insurance" selling fed on itself. Led to circuit breakers.</p></div>
  <div class="ev"><div class="yr">1991</div><h4>India's balance of payments crisis</h4><p>Forex reserves fall to about two weeks of imports. India pledges gold to the Bank of England and the Bank of Japan, devalues the rupee, and launches the liberalisation reforms that transformed its economy.</p></div>
  <div class="ev"><div class="yr">1997–98</div><h4>Asian Financial Crisis</h4><p>Thailand's currency peg breaks; contagion hits Indonesia, South Korea and Malaysia. Short-term dollar borrowing plus fixed exchange rates proved deadly. India, with capital controls, was largely spared.</p></div>
  <div class="ev"><div class="yr">1998</div><h4>Russia default & LTCM</h4><p>Russia defaults; Long-Term Capital Management — a hedge fund run by Nobel laureates and leveraged roughly 25-to-1 — nearly takes down Wall Street and is rescued by a Fed-brokered bailout.</p></div>
  <div class="ev"><div class="yr">2007–2009</div><h4>The Global Financial Crisis</h4><p>US subprime mortgages, securitised and levered, blow up the global banking system. Lehman Brothers fails. The worst crisis since the 1930s.</p></div>
  <div class="ev"><div class="yr">2010–2012</div><h4>Eurozone debt crisis</h4><p>Greece, Ireland, Portugal, Spain and Italy face soaring borrowing costs. Ends after ECB chief Mario Draghi pledges to do "whatever it takes" (July 2012).</p></div>
  <div class="ev"><div class="yr">2013</div><h4>The taper tantrum</h4><p>A hint that the Fed will slow bond-buying sends money fleeing emerging markets. The rupee falls to a record ~₹68/$; India is labelled one of the "Fragile Five".</p></div>
  <div class="ev"><div class="yr">2018</div><h4>IL&FS crisis (India)</h4><p>A large infrastructure lender defaults on ~₹90,000 crore of debt, freezing funding for NBFCs and triggering a credit squeeze. Followed by DHFL and Yes Bank (2020) troubles.</p></div>
  <div class="ev"><div class="yr">Feb–Mar 2020</div><h4>COVID-19 crash</h4><p>The fastest bear market in history, then the fastest recovery — powered by unprecedented central-bank and government support.</p></div>
  <div class="ev"><div class="yr">2022–2023</div><h4>Inflation shock, rate hikes, SVB</h4><p>Post-COVID inflation forces the steepest Fed hikes since 1980. Bonds suffer historic losses; Silicon Valley Bank collapses in March 2023 after a deposit run, followed by Credit Suisse's forced takeover.</p></div>
</div>

<h2>1929: the crash that defined finance</h2>
<p>The Roaring Twenties saw cars, radio and electricity transform America. Stocks rose about sixfold from 1921 to 1929, much of it bought with <strong>margin loans</strong> of up to 90% of the purchase price. When prices dipped in October 1929, margin calls forced selling, which drove prices lower, forcing more selling.</p>
<figure data-chart="dow"></figure>
<p>The crash alone didn't cause the Depression. What turned a crash into a catastrophe was <strong>policy error</strong>: the Federal Reserve let around 9,000 banks fail and the money supply contract by about a third; the US raised tariffs (Smoot-Hawley, 1930), triggering trade wars; governments clung to the gold standard. US unemployment reached ~25%. The responses — the SEC, deposit insurance (FDIC), the Glass-Steagall separation of commercial and investment banking — shaped finance for decades.</p>

<h2>2008: the Global Financial Crisis</h2>
<p>Here's the chain, step by step:</p>
<ol class="steps">
  <li><strong>Cheap money and a housing boom.</strong> After 2001, low rates and a belief that "house prices never fall nationally" fuelled US home buying.</li>
  <li><strong>Subprime lending.</strong> Lenders issued mortgages to borrowers with poor credit, often with teaser rates and no income checks ("NINJA loans").</li>
  <li><strong>Securitisation.</strong> Mortgages were bundled into mortgage-backed securities and CDOs, sliced into tranches, and stamped AAA by rating agencies.</li>
  <li><strong>Leverage.</strong> Investment banks ran leverage of 30-to-1 or more, funded by very short-term borrowing. A 3–4% fall in asset values could wipe them out.</li>
  <li><strong>The turn.</strong> From 2006, house prices fell and defaults rose. Nobody knew who held the bad assets, so banks stopped lending to each other.</li>
  <li><strong>Collapse.</strong> Bear Stearns rescued (March 2008); Fannie Mae and Freddie Mac nationalised; <strong>Lehman Brothers bankrupt on 15 September 2008</strong>; AIG bailed out. Global credit froze.</li>
</ol>
<figure data-chart="gfc"></figure>
<p>The response: the Fed cut rates to zero and launched QE; the US passed the $700 billion TARP bank rescue; China launched a huge stimulus; G20 coordination. Afterwards came the Dodd-Frank Act, Basel III capital rules and bank stress tests.</p>
<div class="callout india"><h5>How 2008 hit India</h5><p>Indian banks had little subprime exposure, but India was hit through <strong>capital flows</strong>: FPIs pulled out to cover losses at home, the Nifty fell about 60% from its January 2008 peak, the rupee slid from ~₹39 to ~₹50 per dollar, and credit tightened. The RBI cut the repo rate from 9% to 4.75% and the government added fiscal stimulus. India recovered quickly — the Nifty doubled in 2009.</p></div>
<figure data-chart="nifty08"></figure>

<h2>2020: the COVID crash</h2>
<figure data-chart="covid"></figure>
<p>As economies locked down, the S&P 500 fell 34% in 23 trading days and the Nifty about 38%. Even "safe" markets like US Treasuries briefly seized up in a dash for cash. Then policymakers threw everything at it: rates to zero, unlimited QE, trillions in fiscal support. Markets bottomed on 23 March 2020 — while the pandemic was still worsening — a reminder that <strong>markets look ahead</strong>, not at today's headlines. The flood of stimulus also planted the seeds of the 2022 inflation surge.</p>

<h2>Common threads</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Thread</th><th>What it means</th><th>Seen in</th></tr></thead>
  <tbody>
    <tr><td>Leverage</td><td>Borrowed money turns falls into forced selling</td><td>1929, LTCM, 2008, Harshad Mehta</td></tr>
    <tr><td>Maturity mismatch</td><td>Borrowing short to lend/invest long; fatal when short-term funding vanishes</td><td>2008 banks, IL&FS, SVB</td></tr>
    <tr><td>Currency mismatch</td><td>Borrowing in dollars, earning in local currency</td><td>1997 Asia, 1991 India</td></tr>
    <tr><td>Contagion</td><td>Fear spreads to healthy institutions and countries</td><td>1997, 2008, Eurozone</td></tr>
    <tr><td>Opacity</td><td>Nobody knows who holds the losses, so everyone is distrusted</td><td>2008 CDOs, FTX</td></tr>
    <tr><td>Policy response</td><td>Fast, large action shortens crises; mistakes deepen them</td><td>1930s (too little), 2008/2020 (massive)</td></tr>
  </tbody>
</table></div>
<div class="pull">Leverage turns a bad investment into a crisis. Short-term funding turns a crisis into a panic.</div>
<p>For an investor, the practical lessons are timeless: avoid excessive leverage, keep an emergency fund so you're never forced to sell, diversify across asset classes, and remember that every crash in this module was eventually followed by recovery — for those who could wait.</p>
`,
  charts: {
    dow: { type: "line", xMode: "year", logToggle: true, height: 310,
      title: "Dow Jones Industrial Average, 1921–1954", subtitle: "The crash, the Depression, and a 25-year road back",
      series: [{ name: "Dow", color: "#e07a7a", area: true, data: [[1921.6,64],[1922.5,95],[1923.5,90],[1924.9,120],[1925.9,157],[1926.9,157],[1927.9,200],[1928.9,300],[1929.67,381],[1929.87,199],[1930.3,294],[1930.99,165],[1931.99,78],[1932.52,41],[1932.99,60],[1933.99,100],[1934.99,104],[1935.99,144],[1936.99,180],[1937.2,194],[1938.25,99],[1939.99,150],[1941.99,111],[1942.3,93],[1944.99,152],[1945.99,193],[1946.4,212],[1948.99,177],[1949.5,161],[1950.99,235],[1952.99,292],[1953.99,280],[1954.89,381],[1954.99,404]] }],
      annotations: [{ x: 1929.67, label: "Sep 1929 peak: 381", dy: -10, dx: 80 }, { x: 1932.52, label: "Jul 1932: 41 (−89%)", dy: -30, dx: 60 }, { x: 1954.89, label: "Nov 1954: peak regained", dy: -40, dx: -40 }],
      caption: "The October 1929 crash was only the beginning: after a 'sucker's rally' in early 1930, the market kept falling for almost three more years, to −89%. Toggle to log scale to see that the 1932–37 recovery was actually huge in percentage terms — but from a tiny base.",
      source: "Dow Jones, approximate closes (price only, excludes dividends)." },
    gfc: { type: "line", xMode: "month", height: 310,
      title: "S&P 500 through the Global Financial Crisis, 2006–2013", subtitle: "Approximate monthly levels",
      series: [{ name: "S&P 500", color: "#86a8d8", area: true, data: [[2006.0,1268],[2006.5,1270],[2006.99,1418],[2007.5,1503],[2007.78,1565],[2007.99,1468],[2008.2,1322],[2008.4,1400],[2008.6,1282],[2008.71,1252],[2008.79,900],[2008.88,752],[2008.99,903],[2009.18,676],[2009.5,919],[2009.99,1115],[2010.3,1217],[2010.5,1030],[2010.99,1258],[2011.3,1363],[2011.75,1099],[2011.99,1258],[2012.99,1426],[2013.24,1570],[2013.99,1848]] }],
      annotations: [{ x: 2007.78, label: "Oct 2007 peak: 1,565", dy: -12, dx: -60 }, { x: 2008.2, label: "Bear Stearns", dy: 36 }, { x: 2008.71, label: "15 Sep: Lehman fails", dy: -40, dx: 50 }, { x: 2009.18, label: "Mar 2009: 676 (−57%)", dy: 24, dx: 70 }, { x: 2013.24, label: "2013: peak regained", dy: -36, dx: -30 }],
      caption: "The decline started a year before Lehman — the market sensed trouble early. The steepest part came in the six weeks after Lehman's failure. The bottom came in March 2009, while the economy was still shedding jobs.",
      source: "S&P Dow Jones Indices, approximate." },
    nifty08: { type: "line", xMode: "month", height: 270,
      title: "Nifty 50, 2007–2009", subtitle: "India caught in the global storm",
      series: [{ name: "Nifty 50", color: "#74c69d", area: true, data: [[2007.0,3966],[2007.5,4300],[2007.83,5900],[2008.02,6288],[2008.06,4899],[2008.2,4800],[2008.4,4800],[2008.5,4040],[2008.71,4072],[2008.82,2524],[2008.99,2959],[2009.18,2620],[2009.38,4300],[2009.5,4400],[2009.99,5201]] }],
      annotations: [{ x: 2008.02, label: "Jan 2008 peak: 6,288", dy: -12, dx: 70 }, { x: 2008.82, label: "Oct 2008: −60%", dy: -30, dx: -40 }, { x: 2009.38, label: "May 2009: election-day surge", dy: -40, dx: -40 }],
      caption: "Indian markets peaked earlier than the US (January 2008) and fell harder in percentage terms, largely because of foreign selling. On 18 May 2009, after a decisive election result, the Sensex hit its upper circuit — rising over 17% — and trading was halted for the day.",
      source: "NSE, approximate." },
    covid: { type: "line", xMode: "month", height: 290,
      title: "S&P 500, the COVID crash and recovery", subtitle: "Dec 2019 – Dec 2021",
      series: [{ name: "S&P 500", color: "#c9a96a", area: true, data: [[2019.99,3231],[2020.13,3386],[2020.17,2954],[2020.19,2711],[2020.2,2386],[2020.22,2237],[2020.25,2584],[2020.33,2912],[2020.42,3100],[2020.5,3100],[2020.6,3390],[2020.67,3580],[2020.75,3363],[2020.84,3270],[2020.88,3570],[2020.99,3756],[2021.3,4180],[2021.5,4298],[2021.75,4357],[2021.99,4766]] }],
      annotations: [{ x: 2020.13, label: "19 Feb: record high", dy: -20, dx: -40 }, { x: 2020.22, label: "23 Mar: −34% in 23 days", dy: 20, dx: 80 }, { x: 2020.6, label: "Aug 2020: new high", dy: -40, dx: 0 }],
      caption: "Compare the shape with 1929 and 2008: a V instead of a long U. The speed of the policy response made the difference. The fastest-ever fall from a record high into a bear market was followed by a recovery to new highs in under six months.",
      source: "S&P Dow Jones Indices, approximate." }
  },
  terms: [
    ["Margin call", "A demand to add cash or sell holdings when leveraged positions lose value."],
    ["Bank run", "Depositors rushing to withdraw money because they fear a bank's failure."],
    ["Subprime", "Loans to borrowers with weak credit histories."],
    ["Securitisation", "Bundling loans into tradable securities."],
    ["CDO", "Collateralised Debt Obligation — a structured security built from pools of debt, sliced into tranches."],
    ["Contagion", "The spread of financial distress from one market or institution to others."],
    ["Maturity mismatch", "Funding long-term assets with short-term liabilities."],
    ["Stagflation", "High inflation combined with stagnant growth and high unemployment."],
    ["Balance of payments crisis", "When a country can't pay for imports or service foreign debt due to scarce foreign currency."],
    ["Bailout", "Financial rescue of a failing institution, usually by government or central bank."],
    ["Stress test", "Regulatory simulation of how banks would fare in a severe downturn."],
    ["Taper tantrum", "The 2013 market sell-off after the Fed signalled slower bond purchases."],
    ["NBFC", "Non-Banking Financial Company — lends but doesn't take regular deposits like a bank."]
  ],
  quiz: [
    { q: "What turned the 1929 crash into the Great Depression, according to most economists?", o: ["The crash alone", "Policy errors — bank failures, money-supply contraction, tariffs and the gold standard", "Oil prices", "Too much regulation"], a: 1, why: "Friedman, Schwartz and Bernanke showed that monetary contraction and bank failures, plus trade wars, deepened the slump." },
    { q: "Why did India pledge its gold in 1991?", o: ["To fight inflation", "Forex reserves had nearly run out, threatening its ability to pay for imports", "To buy US stocks", "To join the gold standard"], a: 1, why: "Reserves covered only about two weeks of imports. The crisis triggered the 1991 liberalisation reforms." },
    { q: "Which event on 15 September 2008 marked the climax of the financial crisis?", o: ["Bear Stearns rescue", "Lehman Brothers bankruptcy", "Greek default", "Fed rate hike"], a: 1, why: "Lehman's failure froze global credit markets." },
    { q: "How was India mainly affected by the 2008 crisis?", o: ["Indian banks held lots of subprime debt", "Through capital outflows, a falling rupee and tighter credit", "India was unaffected", "A housing crash in Mumbai"], a: 1, why: "Foreign investors pulled money out; the Nifty fell ~60% and the rupee weakened sharply." },
    { q: "Silicon Valley Bank (2023) and IL&FS (2018) both suffered from:", o: ["Currency mismatch", "Maturity mismatch / funding problems", "Hyperinflation", "Too little leverage"], a: 1, why: "Both funded long-dated assets with short-term or flighty money; when funding fled, they failed." },
    { q: "The S&P 500 bottomed on 23 March 2020 even though COVID cases kept rising. This shows that:", o: ["Markets are random", "Markets are forward-looking and respond to policy and expectations", "Data was wrong", "The Fed controls prices"], a: 1, why: "Markets price the expected future; massive stimulus improved that outlook before the health situation did." }
  ],
  sources: [
    { type: "Book", title: "The Big Short", by: "Michael Lewis", note: "The 2008 crisis through the eyes of those who bet against it. Also a great film." },
    { type: "Book", title: "Too Big to Fail", by: "Andrew Ross Sorkin", note: "Inside Wall Street and Washington in September 2008." },
    { type: "Book", title: "When Genius Failed", by: "Roger Lowenstein", note: "The rise and fall of LTCM — leverage and hubris." },
    { type: "Book", title: "The Great Crash 1929", by: "John Kenneth Galbraith", note: "Short, witty and still the best account of 1929." },
    { type: "Book", title: "Lords of Finance", by: "Liaquat Ahamed", note: "How central bankers turned a crash into a depression." },
    { type: "Book", title: "1991: How P. V. Narasimha Rao Made History", by: "Sanjaya Baru", note: "India's crisis and reforms year." },
    { type: "Paper", title: "The Financial Crisis Inquiry Report", by: "US Financial Crisis Inquiry Commission (2011)", url: "https://www.govinfo.gov/app/details/GPO-FCIC", note: "The official investigation into 2008 — the conclusions chapter is very readable." },
    { type: "Course", title: "MIT 15.401 Finance Theory I — lecture on the financial crisis", by: "Andrew Lo — MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", note: "Recorded in Fall 2008 as the crisis unfolded." }
  ]
});
