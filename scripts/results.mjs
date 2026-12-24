import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ticketEv } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.scenarios.map(s=>({ ...s, ...ticketEv(s.cash_m, s.tickets_m, 35) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['scenario,cash_m,tickets_m,split_keep_pct,net_ev_usd', ...rows.map(r=>`${r.id},${r.cash_m},${r.tickets_m},${(r.splitShare*100).toFixed(1)},${r.netEv.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Mega-Lottery Split-Pot EV Paradox', '',
  `During a **$900M cash fever (800M tickets sold)**, the expected number of winners hits **λ = ${rows[3].lambda.toFixed(2)}**, slicing your expected share down to **${(rows[3].splitShare*100).toFixed(0)}%**. After 35% taxes, a $2 ticket returns just **$${rows[3].netEv.toFixed(2)}** — still **−$${Math.abs(rows[3].profit).toFixed(2)} EV**.`, '',
  '## What This Calculation Cannot Say',
  '- Non-taxed lotteries (Canada/UK) raise EV relative to US lump-sum taxed jackpots.',
  '- Buying unique combinations strategically slightly trims duplicate-ticket sharing.', ''
].join('\n'));
console.log('Wrote lottery EV results');
