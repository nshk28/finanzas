# Finanzas — learning economics, finance & markets in public

**Live site → https://nshk28.github.io/finanzas/**

I'm learning economics, finance and markets from scratch, and logging the whole journey here.
Every concept goes in the order it finally made sense to me, along with the charts that made it click,
quizzes to test myself, and the best free resources I found (MIT OpenCourseWare, Yale, classic books, Zerodha Varsity).

If you're a complete beginner, this is meant to be the place to start. I keep updating it as I learn.

## What's inside

| Phase | Modules |
|---|---|
| I · Foundations | What Is Money · Banks & the Money Machine · Microeconomics · Macroeconomics |
| II · Finance | Finance Fundamentals · How Markets Work |
| III · The Stock Market | The Stock Market · Analysing a Company · Reading Charts · Investing vs Trading |
| IV · The World | The World Map of Markets · The US Market |
| V · History | Manias & Bubbles · Crashes & Crises |
| VI · Startups | Reading a Startup (how VCs think) |

The site also has:
- Animated, hoverable charts of real market history: tulip mania, 1929, the Nikkei, dot-com, 2008, COVID
- Interactive tools: supply & demand, SIP calculator, an order book, a money-multiplier simulator, a money-flow diagram, a valuation calculator and a startup dilution simulator
- A quiz at the end of every module, an 8-week study plan, a searchable glossary and a library of sources
- A **learning log** (`#/log`) recording what I learned and when

## Follow along

- ⭐ Star the repo to get notified when I add modules
- Suggest a resource or point out a mistake by opening an issue

## Run it locally

Plain HTML, CSS and JavaScript. No build step.

```
python -m http.server 5173
```
Then open http://localhost:5173

## Adding to it (notes to self)

- **New log entry:** add an object at the top of `journal` in `js/data.js`
- **New module:** copy a file in `js/modules/`, set `id`, `num`, `phase`, then add a `<script>` tag in `index.html`
- Charts come from `js/charts.js`, a small dependency-free SVG chart engine

---
*Educational only, not investment advice. Chart data is approximate and rounded for teaching.*
