(function () {
  // Repo rate as a step series: [date, new rate]
  const changes = [[2004.25,6.0],[2005.8,6.25],[2006.1,6.5],[2006.45,6.75],[2006.55,7.0],[2006.85,7.25],[2007.08,7.5],[2007.25,7.75],[2008.45,8.0],[2008.5,8.5],[2008.58,9.0],[2008.8,8.0],[2008.85,7.5],[2008.92,6.5],[2009.0,5.5],[2009.2,5.0],[2009.3,4.75],[2010.2,5.0],[2010.3,5.25],[2010.5,5.5],[2010.58,5.75],[2010.7,6.0],[2010.85,6.25],[2011.08,6.5],[2011.2,6.75],[2011.37,7.25],[2011.45,7.5],[2011.57,8.0],[2011.7,8.25],[2011.82,8.5],[2012.3,8.0],[2013.08,7.75],[2013.25,7.5],[2013.37,7.25],[2013.72,7.5],[2013.82,7.75],[2014.08,8.0],[2015.04,7.75],[2015.17,7.5],[2015.42,7.25],[2015.75,6.75],[2016.27,6.5],[2016.77,6.25],[2017.6,6.0],[2018.43,6.25],[2018.6,6.5],[2019.1,6.25],[2019.26,6.0],[2019.43,5.75],[2019.6,5.4],[2019.76,5.15],[2020.24,4.4],[2020.39,4.0],[2022.35,4.4],[2022.44,4.9],[2022.6,5.4],[2022.75,5.9],[2022.93,6.25],[2023.1,6.5],[2025.1,6.25],[2025.27,6.0],[2025.43,5.5]];
  const repo = [];
  changes.forEach(([x, y], i) => { if (i) repo.push([x - 0.001, changes[i - 1][1]]); repo.push([x, y]); });
  repo.push([2025.8, 5.5]);

  FIN.modules.push({
    id: "banks", num: 2, phase: "I",
    title: "Banks & the Money Machine",
    summary: "What a bank is, how it earns, who prints money, who decides how much — and how the whole economy is kept stable.",
    lede: "Follow a rupee from the printing press to your wallet, and from a loan application to your bank balance. Most people are surprised to learn who really creates money.",
    time: "75 min", level: "Beginner",
    objectives: [
      "Explain what a bank does and read a simplified bank balance sheet",
      "Show how a bank makes money — and the risks that can sink it",
      "Trace the complete flow of money creation: Parliament → RBI → banks → you",
      "Answer precisely: who prints notes, who decides how much, and why printing isn't the real lever",
      "Describe the institutions and tools that keep India's economy stable"
    ],
    body: `
<h2>What is a bank?</h2>
<p>A bank is a business that does three jobs at once:</p>
<div class="grid-3">
  <div class="card"><span class="tag">01 · Deposits</span><h4>Keeps your money safe</h4><p>You deposit salary and savings. To the bank, your deposit is a <em>liability</em> — money it owes you on demand.</p></div>
  <div class="card"><span class="tag">02 · Loans</span><h4>Lends to others</h4><p>Home loans, car loans, business loans, credit cards. Loans are the bank's main <em>assets</em> — money owed to it.</p></div>
  <div class="card"><span class="tag">03 · Payments</span><h4>Moves money</h4><p>Cheques, cards, NEFT, RTGS, UPI. Every digital payment is a transfer between bank balances.</p></div>
</div>
<p>The magic — and the danger — is <strong>maturity transformation</strong>. You can withdraw your savings any day, but the bank lends for 20 years to a home buyer. It works because not everyone withdraws at once. If they do — a <strong>bank run</strong> — even a healthy bank can fail. That is why banks are among the most heavily regulated businesses in the world.</p>

<h3>A bank's balance sheet</h3>
<p>Here's a simplified Indian bank with ₹100 of total assets. Read it as: <em>where the money came from</em> (right) and <em>where it went</em> (left).</p>
<div class="table-wrap"><table>
  <thead><tr><th>Assets — what it owns</th><th>₹</th><th>Liabilities & equity — what it owes</th><th>₹</th></tr></thead>
  <tbody>
    <tr><td>Loans to people and businesses</td><td>60</td><td>Customer deposits (savings, current, FDs)</td><td>80</td></tr>
    <tr><td>Government bonds (G-secs) — required SLR holdings and more</td><td>24</td><td>Borrowings (from RBI, other banks, bonds)</td><td>9</td></tr>
    <tr><td>Cash & balance at the RBI (CRR reserves)</td><td>6</td><td>Other liabilities</td><td>2</td></tr>
    <tr><td>Other assets (branches, IT, etc.)</td><td>10</td><td><strong>Shareholders' equity (capital)</strong></td><td>9</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>100</strong></td><td><strong>Total</strong></td><td><strong>100</strong></td></tr>
  </tbody>
</table></div>
<p>Notice how thin the equity cushion is: ₹9 out of ₹100. If more than about 9% of the assets turn bad, shareholders are wiped out and depositors are at risk. That is <em>leverage</em> — and why regulators obsess over bank capital.</p>

<h2>How a bank makes money</h2>
<p>The core business is the <strong>spread</strong>: borrow cheaply from depositors, lend at higher rates.</p>
<div class="formula">Net Interest Margin (NIM) = (Interest earned − Interest paid) ÷ Earning assets</div>
<p>Example: pay depositors an average 6%, earn an average 9.5% on loans and bonds → a spread of 3.5%. Subtract operating costs (staff, branches, technology ~2%) and <strong>credit costs</strong> (loans that go bad), add <strong>fee income</strong> (cards, processing fees, wealth products, forex), and you get profit. Indian banks typically earn a NIM of about 3–4% and a return on assets of about 1–2%; because of leverage, that becomes a 12–18% return on equity in good years.</p>

<h3>What can sink a bank</h3>
<dl class="def">
  <dt>Credit risk</dt><dd>Borrowers don't repay. In India, a loan unpaid for 90 days becomes a <strong>Non-Performing Asset (NPA)</strong>. Bad corporate loans from the 2000s boom pushed public-sector banks' gross NPAs above 14% around 2018, leading to the Asset Quality Review (2015), the Insolvency and Bankruptcy Code (2016) and government recapitalisation.</dd>
  <dt>Liquidity risk</dt><dd>Depositors want cash faster than the bank can produce it. Yes Bank (2020) and PMC Bank (2019) saw withdrawals restricted.</dd>
  <dt>Interest-rate risk</dt><dd>The bank holds long-term bonds bought at low yields; rates rise; their value falls. This sank Silicon Valley Bank in 2023 (Module 14).</dd>
  <dt>Fraud & operations</dt><dd>The ₹13,000+ crore Nirav Modi–PNB fraud (2018) exploited letters of undertaking issued outside the core banking system.</dd>
</dl>

<h3>Types of banks in India</h3>
<div class="table-wrap"><table>
  <thead><tr><th>Type</th><th>Examples</th><th>Notes</th></tr></thead>
  <tbody>
    <tr><td>Central bank</td><td>Reserve Bank of India</td><td>The bankers' bank and the government's bank. Doesn't serve the public.</td></tr>
    <tr><td>Public-sector banks</td><td>SBI, Bank of Baroda, PNB, Canara</td><td>Majority government-owned; large rural reach.</td></tr>
    <tr><td>Private-sector banks</td><td>HDFC Bank, ICICI, Axis, Kotak</td><td>Dominant in new lending and digital banking.</td></tr>
    <tr><td>Foreign banks</td><td>Citi (retail sold to Axis), HSBC, Standard Chartered</td><td>Mostly corporate and wealth business in India.</td></tr>
    <tr><td>Small finance & payments banks</td><td>AU, Ujjivan / Airtel Payments Bank</td><td>Created post-2015 for financial inclusion; payments banks can't lend.</td></tr>
    <tr><td>Cooperative & regional rural banks</td><td>Urban co-op banks, RRBs</td><td>Local lending; historically weaker governance.</td></tr>
    <tr><td>NBFCs (not banks)</td><td>Bajaj Finance, Muthoot, HDFC (pre-merger)</td><td>Lend but can't take savings/current-account deposits; fund themselves via bonds and bank loans.</td></tr>
  </tbody>
</table></div>
<div class="callout india"><h5>Your safety net</h5><p>Deposits in every bank in India — public, private, foreign, small finance, cooperative — are insured by <strong>DICGC</strong> (an RBI subsidiary) up to <strong>₹5 lakh per depositor per bank</strong>, covering principal and interest. Spreading large savings across banks keeps all of it insured.</p></div>

<h2>Who creates money? Two kinds of money</h2>
<p>Modern economies run on two layers of money:</p>
<div class="grid-2">
  <div class="card"><span class="tag">Layer 1 · Central bank money</span><h4>Cash + reserves</h4><p>Banknotes, coins, and the balances banks hold in their accounts at the RBI ("reserves"). Only the RBI (and the government, for coins) can create it. This is <em>reserve money</em>, M0.</p></div>
  <div class="card"><span class="tag">Layer 2 · Commercial bank money</span><h4>Your bank deposits</h4><p>The balance in your account is a promise by your bank to pay you. Banks create it when they lend. This is most of the money you ever use.</p></div>
</div>
<figure data-chart="m3"></figure>
<p>Under 15% of India's broad money is physical cash. The rest — more than 85% — exists only as numbers in bank ledgers, created mostly through lending.</p>

<h3>The textbook story: the money multiplier</h3>
<p>Economics textbooks explain deposit creation like this: you deposit ₹1 lakh; the bank keeps a fraction as reserves and lends the rest; the borrower spends it; the recipient deposits it in another bank, which lends again… Each round creates new deposits.</p>
<figure data-chart="mult"></figure>
<div class="callout think"><h5>How it really works</h5><p>The multiplier is a useful intuition but runs backwards. In reality, <strong>banks lend first and the deposit appears at the same moment</strong> — the loan <em>creates</em> the deposit (the Bank of England's 2014 paper is the classic explanation). Banks then obtain any reserves they need from the market or the RBI at the policy rate. What actually limits lending is: <strong>(1)</strong> the interest rate set by the RBI, which decides how expensive credit is; <strong>(2)</strong> capital rules — banks need enough equity for every loan; <strong>(3)</strong> creditworthy borrowers who want to borrow; and <strong>(4)</strong> the bank's own profitability and risk appetite.</p></div>

<h2>Who prints the notes — and who decides how much?</h2>
<ol class="steps">
  <li><strong>The legal right.</strong> Under Section 22 of the RBI Act, 1934, the RBI has the <em>sole right to issue banknotes</em> in India. The ₹1 note and all <strong>coins</strong> are the exception: they are issued by the <strong>Government of India</strong> under the Coinage Act, 2011 — the ₹1 note is signed by the Finance Secretary, not the RBI Governor.</li>
  <li><strong>Deciding the quantity.</strong> Each year the RBI estimates how many notes of each denomination will be needed, in consultation with the government. The estimate is based on expected <em>GDP growth</em>, <em>inflation</em>, the need to <em>replace soiled notes</em>, a <em>reserve stock</em>, and changing <em>payment habits</em> (UPI has slowed cash demand). The government approves denominations and designs.</li>
  <li><strong>Printing.</strong> Notes are printed at four presses: two owned by the government through SPMCIL — <strong>Nashik</strong> and <strong>Dewas</strong> — and two owned by the RBI's subsidiary BRBNMPL — <strong>Mysuru</strong> and <strong>Salboni</strong>. Coins are minted at the government's four mints in <strong>Mumbai, Hyderabad, Kolkata and Noida</strong>.</li>
  <li><strong>Distribution.</strong> New notes go to RBI issue offices and then to thousands of <strong>currency chests</strong> — storehouses run by banks on the RBI's behalf — and from there to branches and ATMs.</li>
  <li><strong>Backing.</strong> Since 1957 India has used a <em>minimum reserve system</em>: the RBI must hold at least ₹200 crore of gold and foreign assets (of which ₹115 crore in gold) against note issue. In practice the RBI's assets — government bonds, foreign currency, gold — far exceed the currency issued.</li>
</ol>
<div class="callout warn"><h5>The key insight: printing cash doesn't add money</h5><p>When you withdraw ₹10,000 from an ATM, your <em>deposit</em> falls by ₹10,000 and your <em>cash</em> rises by ₹10,000. Total money is unchanged — you've just swapped its form. Banks get notes from the RBI by paying with their reserves. So cash is printed <strong>to meet demand</strong>, not to expand the economy. The real lever on the quantity of money is the <strong>interest rate</strong> and the RBI's balance sheet, not the printing press.</p></div>

<h2>The complete flow of money</h2>
<p>Step through the story below. Each step lights up the flows involved.</p>
<figure data-chart="flow"></figure>

<h2>Who decides how much money there is?</h2>
<p>No one sets a number like "print ₹10 lakh crore this year." Instead:</p>
<ol class="steps">
  <li><strong>The government and RBI agree on the goal</strong> — CPI inflation of 4% (band 2–6%), reviewed every five years.</li>
  <li><strong>The Monetary Policy Committee (MPC)</strong> — six members: the RBI Governor (casting vote), a Deputy Governor, an RBI executive director, and three external experts appointed by the government — meets at least four times a year (in practice every two months) and sets the <strong>repo rate</strong>.</li>
  <li><strong>The RBI keeps market rates near the repo rate</strong> by adding or draining reserves (repo and reverse-repo auctions, open market operations, forex operations, CRR changes).</li>
  <li><strong>Banks pass it on.</strong> Most new retail loans are linked to an <em>external benchmark</em> (usually the repo rate), so a rate cut lowers EMIs within months.</li>
  <li><strong>The quantity of money follows</strong> — from how much people and businesses choose to borrow at those rates.</li>
</ol>
<figure data-chart="repo"></figure>
<div class="formula">Inflation ↑ → MPC raises repo → loans & EMIs costlier → less borrowing → less new money → demand cools → inflation ↓</div>

<h3>Why not just print more money?</h3>
<p>If money grows much faster than the goods and services an economy can produce, prices rise. Governments that pay their bills by having the central bank create money — <em>monetisation</em> — have ended in hyperinflation: Weimar Germany (1923), Zimbabwe (2008), Venezuela (2016–19). India ended automatic monetisation through "ad hoc Treasury Bills" in 1997, and since 2006 the RBI generally may not buy government bonds directly at auction (FRBM Act). The government must borrow from the market like everyone else.</p>
<p><strong>Quantitative easing</strong> is different in degree, not in kind: the central bank buys bonds <em>from the market</em> in a crisis, temporarily, to lower long-term rates when the policy rate is already near zero. It's powerful — and controversial — precisely because it blurs this line.</p>

<h2>How the economy is maintained: the control room</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Institution</th><th>Controls</th><th>Main tools</th></tr></thead>
  <tbody>
    <tr><td>Reserve Bank of India</td><td>Inflation, the banking system, the rupee, payments</td><td>Repo rate, liquidity operations, CRR/SLR, bank supervision, forex reserves, lender of last resort</td></tr>
    <tr><td>Ministry of Finance / Parliament</td><td>Government spending, taxes, borrowing</td><td>Union Budget, fiscal deficit target, GST (with states via the GST Council)</td></tr>
    <tr><td>SEBI</td><td>Securities markets</td><td>Rules for exchanges, brokers, mutual funds, listed companies</td></tr>
    <tr><td>IRDAI · PFRDA</td><td>Insurance · pensions (NPS)</td><td>Licensing, solvency rules</td></tr>
    <tr><td>Financial Stability and Development Council</td><td>Systemic risk across regulators</td><td>Coordination, chaired by the Finance Minister</td></tr>
    <tr><td>Finance Commission</td><td>Sharing of tax revenue between Centre and states</td><td>Five-year awards</td></tr>
  </tbody>
</table></div>
<h3>The stabilisers</h3>
<ul>
  <li><strong>Inflation targeting</strong> anchors expectations: people and firms set wages and prices believing inflation will stay near 4%.</li>
  <li><strong>Automatic stabilisers</strong>: in a slowdown, tax collections fall and welfare spending rises on their own, cushioning demand.</li>
  <li><strong>Lender of last resort</strong>: the RBI lends to solvent banks facing a run, stopping panics.</li>
  <li><strong>Capital and liquidity rules</strong> (Basel III): Indian banks must keep a capital-to-risk-weighted-assets ratio of at least 9% (plus buffers) and enough liquid assets to survive 30 days of stress.</li>
  <li><strong>Deposit insurance</strong> (₹5 lakh) removes the reason for most small depositors to run.</li>
  <li><strong>Forex reserves</strong> (~$650–700 billion) let the RBI smooth sudden rupee moves and reassure foreign investors.</li>
</ul>

<h3>The payment rails</h3>
<p>Money moves between banks through systems run by the RBI and NPCI: <strong>RTGS</strong> (large, real-time, run by the RBI), <strong>NEFT</strong> (batch-free, 24×7), <strong>IMPS</strong> and <strong>UPI</strong> (instant, run by the National Payments Corporation of India). When you pay by UPI, your bank's reserves at the RBI move to the recipient's bank at settlement — central-bank money settling commercial-bank money.</p>
<div class="pull">The RBI controls the price of money. Banks create most of the quantity. The government decides how it's spent and taxed. Trust holds it all together.</div>
`,
    charts: {
      m3: { type: "bars", title: "What India's money is made of", subtitle: "Components of broad money (M3), approximate share, 2025", suffix: "%", labelWidth: 230,
        items: [["Time deposits (FDs, RDs)", 76, "#86a8d8"], ["Currency with the public", 13, "#c9a96a"], ["Demand deposits (savings, current)", 11, "#74c69d"]],
        caption: "Each bar is a share of the total money supply. Fixed and recurring deposits dominate; physical cash is a small slice. M3 crossed ₹270 lakh crore in 2025.",
        source: "Approximate shares based on RBI money-supply data; rounded." },
      mult: { type: "multiplier", title: "The textbook money multiplier", subtitle: "A deposit gets re-lent bank after bank. Change the reserve ratio.",
        caption: "Each column is one bank in the chain. Blue is what the bank holds back; gold is what it lends on, which becomes the next bank's deposit. With a 10% ratio, ₹1 lakh can support ₹10 lakh of deposits. A lower ratio means more money from the same base. (India's CRR was cut to 3% during 2025 — but remember the callout below: this is a simplification.)" },
      flow: { type: "moneyFlow", title: "The complete flow of money in India", subtitle: "Click 'Next step' to walk through it, or 'Show everything'",
        caption: "Boxes are institutions; arrows are flows of money, rules or decisions. Highlighted arrows move. Read the panel under the diagram for each step.",
        nodes: {
          gov: { x: 110, y: 80, w: 180, label: "Government", sub: "Parliament · Finance Ministry", color: "#86a8d8" },
          rbi: { x: 380, y: 80, w: 180, label: "Reserve Bank of India", sub: "MPC · issues notes", color: "#c9a96a" },
          press: { x: 650, y: 80, w: 180, label: "Presses & mints", sub: "Nashik · Dewas · Mysuru · Salboni" },
          world: { x: 650, y: 250, w: 180, label: "Rest of the world", sub: "exporters · FPIs · dollars" },
          banks: { x: 380, y: 250, w: 180, label: "Commercial banks", sub: "SBI · HDFC · ICICI …", color: "#74c69d" },
          pub: { x: 380, y: 410, w: 220, label: "Households & businesses", sub: "you, your employer, the shop" }
        },
        edges: [
          { id: "gr", from: "gov", to: "rbi", both: true, label: "inflation target,\nMPC members", ly: -36 },
          { id: "pr", from: "press", to: "rbi", label: "notes printed\nto RBI's order", ly: -36 },
          { id: "wr", from: "world", to: "rbi", both: true, label: "buys/sells dollars\n→ reserves", lx: 70, ly: -14 },
          { id: "rb", from: "rbi", to: "banks", both: true, label: "repo loans, bond\nbuying, cash, CRR", lx: 62, ly: 8 },
          { id: "bp", from: "banks", to: "pub", bend: 70, label: "loans create\nnew deposits", lx: 70, ly: -6 },
          { id: "pb", from: "pub", to: "banks", bend: -70, label: "deposits,\nrepayments", lx: -70, ly: -6 },
          { id: "gp", from: "gov", to: "pub", both: true, bend: -110, bendY: 40, label: "spending, salaries ↓\n↑ taxes", lx: -60, ly: 70 },
          { id: "gb", from: "gov", to: "banks", both: true, label: "sells G-sec\nbonds to borrow", lx: -38, ly: 2 }
        ],
        steps: [
          { title: "1 · Parliament writes the rules", nodes: ["gov", "rbi"], edges: ["gr"], text: "The RBI Act, 1934 gives the RBI the sole right to issue banknotes and makes it the government's banker and debt manager. The government, in consultation with the RBI, fixes the inflation target every five years (4% ± 2% since 2016) and appoints three of the six MPC members. Day to day, the RBI runs monetary policy independently." },
          { title: "2 · The MPC sets the price of money", nodes: ["rbi", "banks"], edges: ["rb"], text: "Every two months the MPC votes on the repo rate — the rate at which the RBI lends to banks overnight against government bonds. It doesn't choose an amount of money to print. It chooses a price, and the RBI then adds or drains reserves so that overnight market rates stay close to it." },
          { title: "3 · The RBI creates reserves", nodes: ["rbi", "banks", "world"], edges: ["rb", "wr"], text: "Reserves are banks' balances at the RBI — the money banks use to pay each other. The RBI creates them in three main ways: lending to banks (repo), buying government bonds from banks (open market operations), and buying dollars when foreign money flows in (forex intervention). Selling bonds or dollars destroys reserves. Only the RBI can create this money." },
          { title: "4 · Banks create most of the money you use", nodes: ["banks", "pub"], edges: ["bp"], text: "When a bank approves your ₹20 lakh home loan, it simply types ₹20 lakh into the seller's account. New deposit money now exists. Lending is limited by the repo-linked interest rate, by capital rules, by how many creditworthy people want loans, and by the bank's own caution — not by a pile of savings in a vault." },
          { title: "5 · Cash is printed on demand", nodes: ["press", "rbi", "banks", "pub"], edges: ["pr", "rb", "bp"], text: "People withdraw cash from ATMs. Branches restock from currency chests; banks 'buy' notes from the RBI by giving up reserves. The RBI forecasts demand (growth, inflation, soiled-note replacement, festivals, elections) and places orders with the four presses. Printing changes the form of money, not its total." },
          { title: "6 · The government spends, taxes and borrows", nodes: ["gov", "pub", "banks"], edges: ["gp", "gb"], text: "The government banks with the RBI. When it pays salaries, pensions or contractors, money flows into people's bank accounts. Taxes flow back the other way. When spending exceeds taxes (the fiscal deficit), it borrows by selling bonds — mostly to banks, insurers and funds — in auctions run by the RBI." },
          { title: "7 · Money is destroyed, too", nodes: ["pub", "banks", "gov", "rbi"], edges: ["pb", "gp", "rb"], text: "When you repay a loan, the deposit and the loan both disappear — money is destroyed. Tax payments drain money from the public into the government's account. When the RBI sells bonds or dollars, or banks repay repo loans, reserves shrink. The money supply is a constant flow of creation and destruction." },
          { title: "8 · The feedback loop", nodes: ["rbi", "banks", "pub", "gov"], edges: ["rb", "bp", "pb", "gr"], text: "Inflation, growth and credit data flow back to the MPC. If inflation runs hot, it raises the repo rate: loans get costlier, fewer are taken, money growth slows, demand cools. If the economy is weak, it cuts. Meanwhile the government's budget adds or removes demand. Together, these keep the economy close to its target path." }
        ] },
      repo: { type: "line", xMode: "year", ySuffix: "%", height: 300, duration: 2600, yMin: 3, yMax: 10,
        title: "India's repo rate, 2004–2025", subtitle: "The single most important price in the Indian economy",
        series: [{ name: "Repo rate", color: "#c9a96a", area: true, data: repo }],
        annotations: [
          { x: 2008.58, label: "2008: 9% to fight inflation", dy: -26, dx: -30 },
          { x: 2009.3, label: "Lehman crisis: cut to 4.75%", dy: 40, dx: 40 },
          { x: 2014.08, label: "2013–14: rupee crisis hikes", dy: -24, dx: 40 },
          { x: 2020.39, label: "COVID: record low 4%", dy: 30, dx: -30 },
          { x: 2023.1, label: "2022–23: post-COVID inflation", dy: -30, dx: -40 }
        ],
        caption: "Each flat step is a period when the rate was held; each jump is an MPC (or, before 2016, Governor's) decision. Rates rise when inflation threatens and fall in crises. Compare with the Fed chart in Module 04: the two often move in the same direction.",
        source: "Reserve Bank of India policy announcements; approximate dates. Check rbi.org.in for the current rate." }
    },
    terms: [
      ["Bank", "An institution that takes deposits, makes loans and provides payments."],
      ["Maturity transformation", "Funding long-term loans with short-term deposits."],
      ["Bank run", "Many depositors withdrawing at once, fearing the bank will fail."],
      ["Net interest margin (NIM)", "Interest earned minus interest paid, as a share of earning assets."],
      ["NPA", "Non-Performing Asset — a loan on which payments are overdue by 90+ days."],
      ["CRR", "Cash Reserve Ratio — share of deposits banks must hold as balances with the RBI."],
      ["SLR", "Statutory Liquidity Ratio — share of deposits banks must hold in safe liquid assets, mainly government bonds."],
      ["Capital adequacy (CRAR)", "A bank's capital as a percentage of its risk-weighted assets."],
      ["DICGC", "Deposit Insurance and Credit Guarantee Corporation; insures deposits up to ₹5 lakh per depositor per bank."],
      ["Reserve money (M0)", "Currency in circulation plus banks' reserves at the RBI; central-bank money."],
      ["Reserves", "Balances commercial banks hold in their accounts at the central bank."],
      ["Money multiplier", "Textbook ratio of broad money to reserve money; a simplification of deposit creation."],
      ["Currency chest", "A storehouse of notes and coins run by banks on behalf of the RBI."],
      ["Monetary Policy Committee", "Six-member body that sets India's repo rate to meet the inflation target."],
      ["Open market operations", "Central-bank purchases or sales of government bonds to add or drain reserves."],
      ["Lender of last resort", "The central bank's role lending to solvent banks in a liquidity crisis."],
      ["Monetisation", "Financing government deficits by central-bank money creation."],
      ["External benchmark (EBLR)", "Loan interest rate linked to an outside benchmark, usually the repo rate."],
      ["NPCI", "National Payments Corporation of India, which runs UPI, IMPS and RuPay."]
    ],
    quiz: [
      { q: "Who has the legal right to issue banknotes (other than the ₹1 note) in India?", o: ["The Finance Ministry", "The Reserve Bank of India", "State Bank of India", "SEBI"], a: 1, why: "Section 22 of the RBI Act gives the RBI the sole right to issue banknotes. Coins and the ₹1 note are issued by the Government of India." },
      { q: "You withdraw ₹20,000 cash from an ATM. What happens to the total money supply?", o: ["It rises by ₹20,000", "It falls by ₹20,000", "It stays the same — deposits fall and cash rises by the same amount", "It doubles"], a: 2, why: "Withdrawing converts deposit money into cash. The form changes; the total doesn't." },
      { q: "A bank approves a ₹10 lakh loan and credits the borrower's account. According to the modern understanding, this…", o: ["Moves existing savings from another customer", "Creates ₹10 lakh of new deposit money", "Requires the RBI to print ₹10 lakh first", "Has no effect on money"], a: 1, why: "Loans create deposits. Repaying the loan later destroys that money." },
      { q: "What does the Monetary Policy Committee actually decide?", o: ["How many notes to print", "The repo rate (the price of money)", "Income tax rates", "Which banks get licences"], a: 1, why: "The MPC sets the policy interest rate. The quantity of money then follows from borrowing demand and RBI liquidity operations." },
      { q: "A bank has ₹9 of equity for every ₹100 of assets. Roughly what share of its assets must go bad to wipe out shareholders?", o: ["About 1%", "About 9%", "About 50%", "100%"], a: 1, why: "Losses are absorbed by equity first. Losses beyond ~9% of assets exceed the capital cushion." },
      { q: "With a 10% reserve ratio, the textbook money multiplier is:", o: ["0.1×", "1.1×", "10×", "100×"], a: 2, why: "Multiplier = 1 ÷ reserve ratio = 1 ÷ 0.10 = 10. Real-world lending is limited more by rates, capital and demand." },
      { q: "Up to how much of your deposits in a single Indian bank is insured by DICGC?", o: ["₹1 lakh", "₹5 lakh", "₹10 lakh", "Everything"], a: 1, why: "Since 2020 the limit is ₹5 lakh per depositor per bank, including interest." }
    ],
    sources: [
      { type: "Paper", title: "Money creation in the modern economy", by: "Bank of England Quarterly Bulletin, 2014 Q1", url: "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy", note: "The definitive short explanation of how banks create money. Read this first." },
      { type: "Website", title: "RBI — Currency Management & FAQs", by: "Reserve Bank of India", url: "https://www.rbi.org.in/", note: "Official answers on note printing, currency chests, soiled notes and coins." },
      { type: "Book", title: "Where Does Money Come From?", by: "Josh Ryan-Collins, Tony Greenham, Richard Werner & Andrew Jackson", note: "A clear, detailed guide to the money and banking system." },
      { type: "Book", title: "The Bankers' New Clothes", by: "Anat Admati & Martin Hellwig", note: "Why banks are fragile, and why more capital would make them safer." },
      { type: "Book", title: "I Do What I Do", by: "Raghuram G. Rajan", note: "The former RBI Governor on inflation targeting, bad loans and banking reform in India." },
      { type: "Course", title: "MIT 14.02 Principles of Macroeconomics — money & banking lectures", by: "MIT OpenCourseWare (Spring 2023)", url: "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/", note: "The lectures on financial markets, money and monetary policy." },
      { type: "Website", title: "Khan Academy — Money, banking and central banks", by: "Khan Academy", url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics", note: "Short videos on fractional reserve banking and the central bank's balance sheet." },
      { type: "Data", title: "RBI Database on Indian Economy — money supply & rates", by: "Reserve Bank of India", url: "https://data.rbi.org.in/", note: "Download M0, M3 and repo-rate history yourself." }
    ]
  });
})();
