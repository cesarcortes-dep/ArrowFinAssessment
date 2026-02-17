import { type PriceLadderData, type PriceLevel } from "./types";

// hardcode mockdata can be change for real use data from an api or websoket
const mockPrices: PriceLevel[] = [
  { price: 150.5, bidSize: 500, askSize: 300 },
  { price: 150.45, bidSize: 300, askSize: 400 },
  { price: 150.4, bidSize: 200, askSize: 200 },
  { price: 150.35, bidSize: 600, askSize: 150 },
  { price: 150.3, bidSize: 800, askSize: 600 },
  { price: 150.25, bidSize: 400, askSize: 350 },
  { price: 150.2, bidSize: 250, askSize: 500 },
  { price: 150.15, bidSize: 350, askSize: 280 },
  { price: 150.1, bidSize: 700, askSize: 420 },
  { price: 150.05, bidSize: 550, askSize: 330 },
  { price: 150.0, bidSize: 900, askSize: 750 },
  { price: 149.95, bidSize: 450, askSize: 480 },
  { price: 149.9, bidSize: 600, askSize: 390 },
  { price: 149.85, bidSize: 380, askSize: 520 },
  { price: 149.8, bidSize: 520, askSize: 410 },
];

export function getMockPriceLadder(): PriceLadderData {
  return {
    symbol: "AAPL",
    levels: mockPrices,
    lastUpdate: Date.now(),
  };
}


export function updateMockPrices(levels: PriceLevel[]): PriceLevel[] {
  const updateCount = Math.min(10, levels.length);
  const indices = new Set<number>();

  while (indices.size < updateCount) {
    indices.add(Math.floor(Math.random() * levels.length));
  }

  return levels.map((level, index) => {
    if (!indices.has(index)) {
      return level;
    }


    const change = (Math.random() - 0.5) * 0.2;
    const nextBid = Math.max(50, Math.round(level.bidSize * (1 + change)));
    const nextAsk = Math.max(50, Math.round(level.askSize * (1 + change)));

    if (nextBid === level.bidSize && nextAsk === level.askSize) {
      return level;
    }

    return {
      ...level,
      bidSize: nextBid,
      askSize: nextAsk,
    };
  });
}
