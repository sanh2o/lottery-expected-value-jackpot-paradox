export function ticketEv(cashJackpotM, ticketsSoldM, taxPct = 35, odds = 292201338, smallPrizeEv = 0.32) {
  const lambda = (ticketsSoldM * 1e6) / odds;
  const splitShare = lambda <= 1e-9 ? 1 : (1 - Math.exp(-lambda)) / lambda;
  const grossJackpotEv = ((cashJackpotM * 1e6) / odds) * splitShare;
  const netEv = (grossJackpotEv + smallPrizeEv) * (1 - taxPct / 100);
  return { lambda, splitShare, grossJackpotEv, netEv, profit: netEv - 2.0 };
}
