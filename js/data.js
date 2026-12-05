/* Shared data: phases, study plan, hero chart, extra library entries */
window.FIN = {
  modules: [],
  meta: { handle: "nshk28", github: "https://github.com/nshk28", repo: "https://github.com/nshk28/finanzas", started: "December 2026" },
  // Learning log — newest first. Add an entry each time you learn or add something.
  journal: [
    { date: "2026-12-06", title: "How banks really create money", tags: ["Banks", "Money"], modules: ["banks"],
      text: "Added Module 02. The biggest surprise so far: most money isn't printed by the RBI at all — banks create it when they lend, and an ATM withdrawal doesn't change the money supply. Built a step-by-step money-flow diagram and a repo-rate history chart to make it stick." },
    { date: "2026-12-05", title: "Day 1 — mapping the territory", tags: ["Plan"], modules: ["money", "micro", "macro", "bubbles", "startups"],
      text: "Started from zero. Listed everything I wanted to understand — money, micro & macro, how markets work, the stock market, investing vs trading, the world map of markets, the US market, four centuries of bubbles, and how VCs read startups — then put it in the order a beginner should learn it. Drew on MIT OpenCourseWare, Shiller's Yale course and books like Venture Capital Strategy." }
  ],
  phases: [
    { key: "I", label: "Phase I", name: "Foundations", desc: "What money is, how banks create it, and the two lenses of economics." },
    { key: "II", label: "Phase II", name: "Finance", desc: "The core ideas of finance and how any market works." },
    { key: "III", label: "Phase III", name: "The Stock Market", desc: "How shares trade, how to value a company, how to read a chart." },
    { key: "IV", label: "Phase IV", name: "The World", desc: "Who matters globally, and how it all reaches India." },
    { key: "V", label: "Phase V", name: "History", desc: "Four centuries of bubbles and crashes — and the patterns that repeat." },
    { key: "VI", label: "Phase VI", name: "Startups", desc: "How to read a startup the way a venture capitalist does." }
  ],
  plan: [
    { title: "Money and banks", goal: "Understand what money is, how banks work, and who creates money.", items: ["Module 01 — What Is Money (day 1–2)", "Module 02 — Banks & the Money Machine (day 3–5)", "Read: Bank of England, 'Money creation in the modern economy' (2014)", "Weekend: draw the money-creation flow from memory — RBI, government, banks, you"] },
    { title: "Micro and macro", goal: "See why prices move, and how the whole economy is steered.", items: ["Module 03 — Microeconomics", "Module 04 — Macroeconomics", "Watch MIT 14.01, lectures 1–3", "Read one RBI Monetary Policy Statement summary; track repo rate, CPI, GDP growth, USD/INR"] },
    { title: "Core finance and markets", goal: "Time value of money, risk & return, and how buyers and sellers meet.", items: ["Module 05 — Finance Fundamentals", "Module 06 — How Markets Work", "Use the SIP calculator for three scenarios", "MIT 15.401, sessions on present value"] },
    { title: "The stock exchange", goal: "Understand how shares are issued, listed and traded.", items: ["Module 07 — The Stock Market", "Zerodha Varsity: Introduction to Stock Markets, chapters 1–8", "Open the NSE website and find the Nifty 50's top 10 constituents and their weights"] },
    { title: "Analysing companies and charts", goal: "Read a company's financials and a price chart with confidence.", items: ["Module 08 — Analysing a Company", "Module 09 — Reading Charts", "Pick one listed company; find its revenue, profit, P/E, debt from its annual report"] },
    { title: "Styles and the world map", goal: "Choose how you'd participate, and see global connections.", items: ["Module 10 — Investing vs Trading", "Module 11 — The World Map of Markets", "Follow: US 10-year yield, Brent crude, DXY for a week and note Nifty's reaction"] },
    { title: "The US engine and bubbles", goal: "Understand Wall Street and recognise a mania.", items: ["Module 12 — The US Market", "Module 13 — Manias & Bubbles", "Read: Kindleberger, Manias, Panics, and Crashes, ch. 1–2"] },
    { title: "Crises and startups", goal: "Learn from crashes; learn to read a startup.", items: ["Module 14 — Crashes & Crises", "Module 15 — Reading a Startup", "Write a one-page investment memo on any startup using the 9-factor framework"] }
  ],
  heroChart: {
    type: "line", height: 280, log: true, logToggle: true, xMode: "year", duration: 3200,
    title: "The Sensex since 1979", subtitle: "India's oldest stock index, year-end (base 100 in 1979) — hover to explore, toggle the scale",
    series: [{ name: "Sensex", area: true, data: [[1979,100],[1980,173],[1981,227],[1982,218],[1983,245],[1984,271],[1985,527],[1986,524],[1987,442],[1988,666],[1989,778],[1990,1048],[1991,1908],[1992,2615],[1993,3346],[1994,3926],[1995,3110],[1996,3085],[1997,3659],[1998,3055],[1999,5005],[2000,3972],[2001,3262],[2002,3377],[2003,5839],[2004,6603],[2005,9398],[2006,13787],[2007,20287],[2008,9647],[2009,17465],[2010,20509],[2011,15455],[2012,19427],[2013,21171],[2014,27499],[2015,26118],[2016,26626],[2017,34057],[2018,36068],[2019,41254],[2020,47751],[2021,58254],[2022,60841],[2023,72240],[2024,78139]] }],
    annotations: [
      { x: 1991, label: "1991: liberalisation", dy: -46, dx: -10 },
      { x: 1992, label: "1992: Harshad Mehta", dy: 40, dx: 30 },
      { x: 2008, label: "2008: global crisis", dy: 40, dx: 10 },
      { x: 2020, label: "2020: COVID", dy: 36, dx: 0 }
    ],
    caption: "On a log scale, equal vertical distances mean equal percentage moves — so a fall from 20,000 to 10,000 looks the same size as one from 2,000 to 1,000. Switch to linear and early history flattens into nothing.",
    source: "BSE year-end closes, rounded; for illustration."
  },
  extraSources: [
    { type: "Book", title: "The Ascent of Money", by: "Niall Ferguson", note: "A readable history of money, banks, bonds, stocks, insurance and housing." },
    { type: "Book", title: "Basic Economics", by: "Thomas Sowell", note: "Economics explained without a single equation or graph." },
    { type: "Book", title: "The Psychology of Money", by: "Morgan Housel", note: "Short essays on behaviour, risk and compounding." },
    { type: "Book", title: "A Random Walk Down Wall Street", by: "Burton Malkiel", note: "The classic argument for low-cost index investing; also covers bubbles." },
    { type: "Book", title: "This Time Is Different: Eight Centuries of Financial Folly", by: "Carmen Reinhart & Kenneth Rogoff", note: "Data-driven history of debt crises." },
    { type: "Book", title: "Lords of Finance", by: "Liaquat Ahamed", note: "How four central bankers' decisions shaped the Great Depression. Pulitzer Prize winner." },
    { type: "Course", title: "Financial Markets (ECON 252)", by: "Robert Shiller — Open Yale Courses", url: "https://oyc.yale.edu/economics/econ-252", note: "A Nobel laureate's full introductory course on markets, free." },
    { type: "Website", title: "Zerodha Varsity", by: "Zerodha", url: "https://zerodha.com/varsity/", note: "The best free, India-specific modules on markets, analysis and trading." },
    { type: "Website", title: "Khan Academy — Economics & Finance", by: "Khan Academy", url: "https://www.khanacademy.org/economics-finance-domain", note: "Short videos for any concept you get stuck on." },
    { type: "Data", title: "FRED — Federal Reserve Economic Data", by: "Federal Reserve Bank of St. Louis", url: "https://fred.stlouisfed.org/", note: "Chart almost any economic series yourself." },
    { type: "Data", title: "RBI Database on Indian Economy", by: "Reserve Bank of India", url: "https://data.rbi.org.in/", note: "Official Indian macro data: rates, inflation, credit, forex." }
  ]
};
