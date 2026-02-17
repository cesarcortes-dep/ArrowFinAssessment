
export interface PriceLevel {
  price: number;
  bidSize: number;
  askSize: number;
}

export interface PriceLadderData {
  levels: PriceLevel[];
  symbol: string;
  lastUpdate: number;
}
