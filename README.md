# Mega-Lottery Split-Pot EV Paradox

**Question:** Why does a $1.5 billion jackpot rarely turn a $2 ticket into a +EV bet once ticket sales surge?

> Exact Poisson split-pot expected value E[win] = J·(1 − e^(−λ))/λ − tax showing why hype crowds eat the jackpot!

Part of the open-calculation Tier 3 series (`#364`, `Strange money & economic traps`). Parent scaffold: `FinanceAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/lottery-expected-value-jackpot-paradox/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Ignores birthday-number clustering (which worsens real duplicate-winner splitting on numbers ≤31).

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
