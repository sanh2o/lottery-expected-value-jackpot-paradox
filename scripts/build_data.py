#!/usr/bin/env python3
"""Generate web/data/study.json for lottery-expected-value-jackpot-paradox."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "lottery-ev-v1",
  "odds": 292201338,
  "ticket_price": 2.0,
  "scenarios": [
    {
      "id": "quiet",
      "label": "Quiet $150M cash (40M tickets)",
      "cash_m": 150,
      "tickets_m": 40
    },
    {
      "id": "mid",
      "label": "Medium $350M cash (120M tickets)",
      "cash_m": 350,
      "tickets_m": 120
    },
    {
      "id": "hype",
      "label": "Hype $650M cash (400M tickets)",
      "cash_m": 650,
      "tickets_m": 400
    },
    {
      "id": "fever",
      "label": "Fever $900M cash (800M tickets)",
      "cash_m": 900,
      "tickets_m": 800
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
