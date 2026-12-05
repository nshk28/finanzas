FIN.modules.push({
  id: "micro", num: 3, phase: "I",
  title: "Microeconomics",
  summary: "Supply, demand, prices, costs and competition — the economics of individual choices.",
  lede: "Microeconomics zooms in: one buyer, one firm, one market. It explains why onions get expensive, why airlines charge different fares and why monopolies are dangerous.",
  time: "50 min", level: "Beginner",
  objectives: [
    "Distinguish microeconomics from macroeconomics",
    "Use supply and demand to predict price changes",
    "Explain elasticity, opportunity cost and marginal thinking",
    "Identify market structures from perfect competition to monopoly"
  ],
  body: `
<h2>Micro vs macro</h2>
<div class="grid-2">
  <div class="card"><span class="tag">Micro</span><h4>The trees</h4><p>Decisions of individual households, firms and industries. Prices of specific goods, wages in a profession, strategy of a company.</p></div>
  <div class="card"><span class="tag">Macro</span><h4>The forest</h4><p>The economy as a whole: total output (GDP), inflation, unemployment, interest rates, exchange rates. Covered in Module 04.</p></div>
</div>
<p>Both rest on one foundation: <strong>scarcity</strong>. Resources — time, money, land, labour — are limited, while wants are not. Economics is the study of how people choose under scarcity.</p>

<h3>Four ideas that run through everything</h3>
<ol class="steps">
  <li><strong>Opportunity cost.</strong> The true cost of anything is the next-best thing you gave up. A year doing an MBA costs the fees <em>and</em> the salary you didn't earn.</li>
  <li><strong>Thinking at the margin.</strong> Decisions are about "one more": one more hour of study, one more unit produced. Rational choice means continuing while marginal benefit exceeds marginal cost.</li>
  <li><strong>Incentives matter.</strong> People respond to rewards and penalties. Raise a tax on cigarettes and fewer are bought.</li>
  <li><strong>Trade creates value.</strong> Voluntary exchange makes both sides better off — the basis of specialisation and comparative advantage.</li>
</ol>

<h2>Supply and demand</h2>
<p><strong>Demand</strong> is how much buyers want to purchase at each price. As price rises, people buy less — the <em>law of demand</em> — so the demand curve slopes <em>down</em>.</p>
<p><strong>Supply</strong> is how much sellers want to offer at each price. Higher prices attract more production — the supply curve slopes <em>up</em>.</p>
<p>Where they cross is the <strong>equilibrium</strong>: the price at which the quantity buyers want equals the quantity sellers offer. Try it:</p>
<figure data-chart="sd"></figure>

<h3>Moving along vs shifting the curve</h3>
<p>A change in the good's <em>own price</em> moves you <strong>along</strong> a curve. Anything else shifts the <strong>whole curve</strong>:</p>
<table>
  <thead><tr><th>Demand shifts right when…</th><th>Supply shifts right when…</th></tr></thead>
  <tbody>
    <tr><td>Incomes rise (for normal goods)</td><td>Production costs fall (cheaper inputs)</td></tr>
    <tr><td>Price of a substitute rises (tea gets pricier → coffee demand up)</td><td>Technology improves</td></tr>
    <tr><td>Tastes or trends change in its favour</td><td>More sellers enter the market</td></tr>
    <tr><td>People expect prices to rise later</td><td>Good weather / harvests (for farm goods)</td></tr>
  </tbody>
</table>
<div class="callout india"><h5>India lens — the onion cycle</h5><p>When unseasonal rain damages the onion crop, <em>supply</em> shifts left. Demand for onions barely changes (every kitchen needs them), so the price jumps sharply. The government responds by banning exports or releasing buffer stocks — both attempts to shift supply back to the right.</p></div>

<h2>Elasticity: how sensitive?</h2>
<p><strong>Price elasticity of demand</strong> measures how strongly quantity demanded reacts to price.</p>
<div class="formula">Elasticity = % change in quantity demanded ÷ % change in price</div>
<ul>
  <li><strong>Inelastic</strong> (|E| &lt; 1): necessities with few substitutes — salt, petrol, medicines, onions. Price rises barely dent demand. Governments love taxing these.</li>
  <li><strong>Elastic</strong> (|E| &gt; 1): luxuries and goods with many substitutes — a particular brand of biscuits, restaurant meals, flights for holidays.</li>
</ul>
<p>Why it matters in finance: a company selling an inelastic product has <strong>pricing power</strong> — it can pass on cost increases without losing customers. Investors pay a premium for that.</p>

<h2>Costs and profit</h2>
<dl class="def">
  <dt>Fixed costs</dt><dd>Don't change with output: rent, salaries, machinery.</dd>
  <dt>Variable costs</dt><dd>Rise with output: raw materials, packaging, delivery.</dd>
  <dt>Marginal cost</dt><dd>The cost of producing one more unit.</dd>
  <dt>Economies of scale</dt><dd>Average cost per unit falls as output grows, because fixed costs are spread wider. This is why big firms can undercut small ones.</dd>
  <dt>Profit</dt><dd>Revenue − total cost. A firm maximises profit where marginal revenue = marginal cost.</dd>
</dl>

<h2>Market structures</h2>
<div class="table-wrap"><table>
  <thead><tr><th>Structure</th><th>Sellers</th><th>Pricing power</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td>Perfect competition</td><td>Very many, identical product</td><td>None — price takers</td><td>Wheat at a mandi, forex markets</td></tr>
    <tr><td>Monopolistic competition</td><td>Many, differentiated products</td><td>Some (via branding)</td><td>Restaurants, clothing brands</td></tr>
    <tr><td>Oligopoly</td><td>A few large firms</td><td>Significant; strategic</td><td>Indian telecom (Jio, Airtel, Vi), cement, airlines</td></tr>
    <tr><td>Monopoly</td><td>One</td><td>High; regulated</td><td>Indian Railways, local electricity distribution</td></tr>
  </tbody>
</table></div>
<p>For an investor, market structure is half the story of a business. Companies in oligopolies or with monopoly-like positions often earn high, durable profits — what Warren Buffett calls an <strong>economic moat</strong>. You'll use this idea again in Modules 08 and 15.</p>

<h2>When markets fail</h2>
<p>Markets are powerful but not perfect. <strong>Market failures</strong> include <em>externalities</em> (pollution — the factory doesn't pay for the smoke), <em>public goods</em> (street lights, defence — no one can be excluded, so no one wants to pay), <em>information asymmetry</em> (a used-car seller knows more than the buyer) and <em>monopoly power</em>. These justify government roles like regulation, taxes and subsidies.</p>

<h2>Game theory, briefly</h2>
<p>When a few players' decisions depend on each other — two telecoms setting prices, two countries setting tariffs — economists use <strong>game theory</strong>. The famous <em>prisoner's dilemma</em> shows how two rational players, each acting in self-interest, can end up worse off than if they had cooperated. This explains price wars, arms races and why cartels are unstable.</p>
`,
  charts: {
    sd: { type: "supplyDemand", title: "Supply & demand — try it", subtitle: "Drag the sliders to shift each curve. The dashed lines are the starting curves.",
      caption: "Price is on the vertical axis, quantity on the horizontal. Demand slopes down (cheaper = buy more); supply slopes up (pricier = produce more). The dot where they cross is the market price. Shift demand right (more buyers) and the dot moves up and right: higher price, more sold." }
  },
  terms: [
    ["Scarcity", "Limited resources relative to unlimited wants; the basic problem of economics."],
    ["Opportunity cost", "The value of the next-best alternative given up when making a choice."],
    ["Marginal", "Relating to one additional unit — marginal cost, marginal benefit, marginal revenue."],
    ["Law of demand", "Other things equal, as price rises, quantity demanded falls."],
    ["Equilibrium", "The price at which quantity supplied equals quantity demanded."],
    ["Price elasticity", "Responsiveness of quantity demanded to a change in price."],
    ["Economies of scale", "Falling average cost per unit as production volume increases."],
    ["Oligopoly", "A market dominated by a few large sellers."],
    ["Monopoly", "A market with a single seller and no close substitutes."],
    ["Externality", "A cost or benefit that falls on third parties not involved in a transaction."],
    ["Economic moat", "A durable competitive advantage that protects a firm's profits from rivals."],
    ["Pricing power", "A firm's ability to raise prices without losing many customers."]
  ],
  quiz: [
    { q: "A bad monsoon damages the onion crop. What happens in the onion market?", o: ["Demand shifts left; price falls", "Supply shifts left; price rises", "Supply shifts right; price falls", "Nothing — onion prices are fixed"], a: 1, why: "Less onion is available at every price, so supply shifts left. With steady demand, the equilibrium price rises." },
    { q: "Which product is likely to have the most inelastic demand?", o: ["A specific brand of chips", "Holiday flights", "Insulin for a diabetic patient", "Restaurant meals"], a: 2, why: "Essential goods with no substitutes are price-inelastic: people buy them almost regardless of price." },
    { q: "You quit a ₹8 lakh/year job to do a 2-year course costing ₹10 lakh. The economic cost of the course is roughly:", o: ["₹10 lakh", "₹16 lakh", "₹26 lakh", "₹8 lakh"], a: 2, why: "Opportunity cost includes forgone salary: ₹10 lakh fees + ₹16 lakh of salary not earned = ₹26 lakh." },
    { q: "The Indian telecom market, dominated by three big players, is best described as:", o: ["Perfect competition", "Monopoly", "Oligopoly", "Monopolistic competition"], a: 2, why: "A few large firms whose pricing decisions affect each other = oligopoly." },
    { q: "A factory pollutes a river and nearby farmers' crops suffer. This is an example of:", o: ["A positive externality", "A negative externality", "Economies of scale", "Price elasticity"], a: 1, why: "A cost imposed on third parties who are not part of the transaction is a negative externality." },
    { q: "Why do investors value 'pricing power'?", o: ["It guarantees a monopoly", "The firm can pass on cost increases without losing many customers, protecting profits", "It lowers taxes", "It increases elasticity"], a: 1, why: "Pricing power usually comes from inelastic demand or a strong brand, and it keeps margins stable during inflation." }
  ],
  sources: [
    { type: "Course", title: "MIT 14.01SC Principles of Microeconomics", by: "MIT OpenCourseWare (Scholar edition, Fall 2011)", url: "https://ocw.mit.edu/courses/14-01sc-principles-of-microeconomics-fall-2011/", note: "Self-paced video lectures with problem sets. Unit 1 (supply, demand, elasticity) covers this module." },
    { type: "Book", title: "Basic Economics", by: "Thomas Sowell", note: "Part I (Prices and Markets) — no equations, all intuition." },
    { type: "Book", title: "Economics in One Lesson", by: "Henry Hazlitt", note: "A short classic on seeing the unseen effects of policies." },
    { type: "Book", title: "Principles of Economics", by: "N. Gregory Mankiw", note: "The standard first-year textbook; Chapters 1–7 for micro basics." },
    { type: "Website", title: "Khan Academy — Microeconomics", by: "Khan Academy", url: "https://www.khanacademy.org/economics-finance-domain/microeconomics", note: "Short videos on every graph in this module." }
  ]
});
