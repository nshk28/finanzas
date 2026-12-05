FIN.modules.push({
  id: "money", num: 1, phase: "I",
  title: "What Is Money",
  summary: "Why money exists, what makes something money, and who creates it.",
  lede: "Money is not paper, metal or digits. It is a shared agreement — a technology for trust that lets strangers trade.",
  time: "35 min", level: "Beginner",
  objectives: [
    "Explain the three functions of money and why barter fails",
    "Trace the history from cowrie shells to UPI and crypto",
    "Understand fiat money, and who actually creates it (hint: mostly banks)",
    "Calculate how inflation erodes purchasing power using the Rule of 72"
  ],
  body: `
<h2>The problem money solves</h2>
<p>Imagine a village with no money. A farmer has rice and wants shoes. The shoemaker wants fish, not rice. For a trade to happen, each person must want exactly what the other has, at the same time. Economists call this the <strong>double coincidence of wants</strong>, and it makes barter painfully slow.</p>
<p>Money breaks the knot. The farmer sells rice for money, and uses money to buy shoes. Money is the thing <em>everyone</em> accepts, so nobody has to find a perfect match.</p>

<h3>The three jobs of money</h3>
<div class="grid-3">
  <div class="card"><span class="tag">01</span><h4>Medium of exchange</h4><p>Accepted in payment for goods and services. The core job.</p></div>
  <div class="card"><span class="tag">02</span><h4>Unit of account</h4><p>A common ruler for value — a phone costs ₹20,000, a meal ₹200, so a phone = 100 meals.</p></div>
  <div class="card"><span class="tag">03</span><h4>Store of value</h4><p>Lets you save today's work to spend later — if inflation doesn't eat it.</p></div>
</div>
<p>Good money is <strong>durable</strong> (doesn't rot), <strong>portable</strong>, <strong>divisible</strong> (you can make change), <strong>uniform</strong> (one ₹100 note equals any other), <strong>scarce</strong> (not freely created) and <strong>widely accepted</strong>. Rice fails on durability; diamonds fail on divisibility; gold scores well on almost everything — which is why it dominated for millennia.</p>

<h2>A short history of money</h2>
<div class="timeline">
  <div class="ev"><div class="yr">Prehistory</div><h4>Barter and commodity money</h4><p>Cattle, grain, salt and cowrie shells — things valuable in themselves. Cowries circulated in India and Africa for centuries.</p></div>
  <div class="ev"><div class="yr">c. 600 BCE</div><h4>The first coins</h4><p>Lydia (modern Turkey) stamps electrum coins; around the same era, India's punch-marked silver coins (<em>karshapana</em>) appear. A ruler's stamp guarantees weight and purity.</p></div>
  <div class="ev"><div class="yr">11th century</div><h4>Paper money in China</h4><p>Song-dynasty China issues paper notes. Later dynasties over-print them — history's first great paper inflation.</p></div>
  <div class="ev"><div class="yr">1694</div><h4>Central banking begins</h4><p>The Bank of England is founded to lend to the government. Banknotes become promises to pay in gold or silver.</p></div>
  <div class="ev"><div class="yr">1870s–1914</div><h4>The classical gold standard</h4><p>Major currencies are convertible into fixed amounts of gold, fixing exchange rates between them.</p></div>
  <div class="ev"><div class="yr">1935</div><h4>The Reserve Bank of India</h4><p>Established to issue currency and manage credit; nationalised in 1949.</p></div>
  <div class="ev"><div class="yr">1944</div><h4>Bretton Woods</h4><p>After WWII, currencies are pegged to the US dollar, and the dollar to gold at $35/oz. The dollar becomes the world's reserve currency.</p></div>
  <div class="ev"><div class="yr">1971</div><h4>The Nixon shock — fiat era</h4><p>The US ends dollar convertibility into gold. Since then, nearly all money is <strong>fiat</strong>: valuable because governments declare it legal tender and people trust it.</p></div>
  <div class="ev"><div class="yr">2009</div><h4>Bitcoin</h4><p>A digital asset with a fixed supply and no central issuer. Whether crypto is "money" is still debated — it is volatile, so it struggles as a unit of account.</p></div>
  <div class="ev"><div class="yr">2016</div><h4>UPI and demonetisation</h4><p>India launches UPI (instant bank-to-bank payments) and withdraws ₹500/₹1000 notes. Digital payments explode; UPI now processes over ten billion transactions a month.</p></div>
  <div class="ev"><div class="yr">2022 →</div><h4>Central Bank Digital Currencies</h4><p>The RBI pilots the e-rupee (₹e) — sovereign money in digital form.</p></div>
</div>

<h2>Fiat money and who creates it</h2>
<p>A ₹500 note is printed paper worth a few rupees to produce. It is worth ₹500 because the law says it must be accepted to settle debts (<em>legal tender</em>), the government accepts it for taxes, and — most importantly — everyone trusts everyone else will accept it.</p>
<p>Here is the surprising part: <strong>most money is not printed by the central bank. It is created by commercial banks when they lend.</strong> When HDFC Bank gives you a ₹10 lakh home loan, it doesn't hand over someone else's savings — it credits ₹10 lakh to your account. New deposit money now exists. When you repay, it disappears. The Bank of England explained this clearly in a famous 2014 paper (linked below).</p>
<table>
  <thead><tr><th>Measure</th><th>What it includes</th><th>Think of it as</th></tr></thead>
  <tbody>
    <tr><td>M0 (reserve money)</td><td>Currency in circulation + banks' deposits at the RBI</td><td>The "base" the central bank controls directly</td></tr>
    <tr><td>M1 (narrow money)</td><td>Currency with the public + demand deposits (savings/current accounts)</td><td>Money ready to spend</td></tr>
    <tr><td>M3 (broad money)</td><td>M1 + time deposits (fixed deposits)</td><td>India's headline money-supply measure</td></tr>
  </tbody>
</table>
<p>The central bank steers this system mainly through <strong>interest rates</strong> (in India, the <em>repo rate</em>) — which you'll meet properly in Module 04.</p>

<h2>Inflation: the silent tax</h2>
<p>If the amount of money grows faster than the goods and services available, each rupee buys less. That is <strong>inflation</strong>: a general rise in prices, or equivalently a fall in the purchasing power of money.</p>
<figure data-chart="inflation"></figure>
<p>A handy shortcut is the <strong>Rule of 72</strong>: divide 72 by the annual rate to get roughly how many years it takes to double (or, for inflation, to halve purchasing power).</p>
<div class="formula">Years to halve ≈ 72 ÷ inflation rate &nbsp;·&nbsp; at 6%: 72 ÷ 6 = 12 years</div>
<p>This is why keeping savings only in cash or a low-interest account quietly makes you poorer. What matters is the <strong>real return</strong>: your return minus inflation.</p>
<div class="formula">Real return ≈ Nominal return − Inflation &nbsp;·&nbsp; 7% FD − 6% inflation ≈ 1% real</div>

<div class="callout india"><h5>India lens</h5><p>The RBI targets CPI inflation of <strong>4%, within a band of 2–6%</strong> (the flexible inflation-targeting framework adopted in 2016). When inflation runs above 6%, expect the RBI to raise rates; when it falls comfortably, rates may be cut.</p></div>

<h3>Deflation and hyperinflation</h3>
<p>Prices can also fall (<em>deflation</em>) — which sounds good but can be dangerous: people delay purchases, debts become heavier in real terms, and economies stall (Japan in the 1990s–2000s). At the other extreme, <em>hyperinflation</em> — Weimar Germany in 1923, Zimbabwe in 2008, Venezuela in the late 2010s — destroys money's role entirely, usually after governments print money to pay their bills.</p>

<div class="pull">Money is a social technology. It works only as long as people believe it will keep working tomorrow.</div>
`,
  charts: {
    inflation: {
      type: "line", xMode: "num", xLabelTip: "Year", yPrefix: "₹", height: 300,
      title: "What ₹100 will buy in the future", subtitle: "Purchasing power of ₹100 kept as cash, at three inflation rates",
      series: [
        { name: "4% inflation", color: "#74c69d", data: Charts.gen.decay(100, 0.04, 30) },
        { name: "6% inflation", color: "#c9a96a", data: Charts.gen.decay(100, 0.06, 30) },
        { name: "8% inflation", color: "#e07a7a", data: Charts.gen.decay(100, 0.08, 30) }
      ],
      annotations: [{ x: 12, s: 1, label: "Year 12: ₹100 buys ~₹50 of goods", dy: -50, dx: 30 }],
      caption: "The horizontal axis is years from today; the vertical axis is what your ₹100 is worth in today's money. All three lines start at 100 and slope down — faster when inflation is higher. Hover to read exact values.",
      source: "Calculated: 100 ÷ (1 + inflation)^years."
    }
  },
  terms: [
    ["Barter", "Direct exchange of goods without money; limited by the double coincidence of wants."],
    ["Fiat money", "Money with no intrinsic value, accepted because a government declares it legal tender and people trust it."],
    ["Legal tender", "Money that must, by law, be accepted to settle debts."],
    ["Gold standard", "A system where currency is convertible into a fixed amount of gold."],
    ["Inflation", "A sustained rise in the general price level; a fall in money's purchasing power."],
    ["Deflation", "A sustained fall in the general price level."],
    ["Purchasing power", "The quantity of goods and services one unit of money can buy."],
    ["Real return", "Return after subtracting inflation; what your wealth actually gains."],
    ["Broad money (M3)", "Currency plus all bank deposits, including fixed deposits; India's main money-supply measure."],
    ["CBDC", "Central Bank Digital Currency, e.g. the RBI's e-rupee."]
  ],
  quiz: [
    { q: "Why does barter make trade so difficult?", o: ["Goods are always too expensive", "Each side must want exactly what the other has at the same time", "Governments ban it", "It requires a bank account"], a: 1, why: "This is the double coincidence of wants. Money removes it because everyone accepts money." },
    { q: "Since 1971, the US dollar has been backed by…", o: ["Gold at $35 an ounce", "Silver reserves", "Nothing physical — it is fiat money backed by trust and law", "A basket of other currencies"], a: 2, why: "The Nixon shock ended gold convertibility. Almost all modern money is fiat." },
    { q: "When a commercial bank issues a new loan, what usually happens to the money supply?", o: ["It falls", "It stays the same — the bank lends out other people's savings", "It rises — the loan creates a new deposit", "Only the RBI can change it"], a: 2, why: "Lending creates new deposit money; repaying a loan destroys it. Most money in the economy is bank deposits created this way." },
    { q: "With 6% annual inflation, roughly how long until cash loses half its purchasing power?", o: ["6 years", "12 years", "20 years", "36 years"], a: 1, why: "Rule of 72: 72 ÷ 6 ≈ 12 years." },
    { q: "Your fixed deposit pays 7% and inflation is 6%. Your approximate real return is:", o: ["13%", "7%", "1%", "−1%"], a: 2, why: "Real return ≈ nominal return − inflation = 7% − 6% = 1%." },
    { q: "What is the RBI's inflation target under flexible inflation targeting?", o: ["0%", "2% (±1%)", "4% (within 2–6%)", "10%"], a: 2, why: "Since 2016, the RBI targets 4% CPI inflation with a tolerance band of 2% to 6%." }
  ],
  sources: [
    { type: "Book", title: "The Ascent of Money", by: "Niall Ferguson", note: "Chapter 1 ('Dreams of Avarice') is a perfect companion to this module." },
    { type: "Book", title: "Money: The Unauthorized Biography", by: "Felix Martin", note: "Argues money is a system of credit, not a 'thing' — eye-opening." },
    { type: "Paper", title: "Money creation in the modern economy", by: "Bank of England Quarterly Bulletin, 2014 Q1", url: "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy", note: "The clearest official explanation that banks create money by lending." },
    { type: "Course", title: "MIT 15.S12 Blockchain and Money", by: "Gary Gensler — MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/", note: "Lecture 1 covers the history and functions of money before crypto." },
    { type: "Website", title: "RBI — Monetary Policy & inflation targeting", by: "Reserve Bank of India", url: "https://www.rbi.org.in/", note: "Read the latest Monetary Policy Statement to see these ideas in action." }
  ]
});
