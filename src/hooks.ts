import { useEffect, useState } from "react";
import { type PriceLadderData } from "./types";
import { getMockPriceLadder, updateMockPrices } from "./mockData";

export function useMockPriceFeed() {
  const [data, setData] = useState<PriceLadderData | null>(() => {
    return getMockPriceLadder();
  });

  useEffect(() => {
    const interval = setInterval(
      () => {
        setData((prevData) => {
          if (!prevData) return prevData;

          return {
            ...prevData,
            levels: updateMockPrices(prevData.levels),
            lastUpdate: Date.now(),
          };
        });
      },
      100 + Math.random() * 150,
    ); // 100ms 250ms

    return () => clearInterval(interval);
  }, []);

  return data;
}
