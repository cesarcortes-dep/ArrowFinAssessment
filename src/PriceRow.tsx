import { memo, useEffect, useRef, useState } from "react";
import { type PriceLevel } from "./types";
import { priceLadderClasses } from "./styles";

interface PriceRowProps {
  level: PriceLevel;
  onBidClick: (level: PriceLevel) => void;
  onAskClick: (level: PriceLevel) => void;
}

export const PriceRow = memo(function PriceRow({
  level,
  onBidClick,
  onAskClick,
}: PriceRowProps) {
  const [bidFlash, setBidFlash] = useState<"up" | "down" | null>(null);
  const [askFlash, setAskFlash] = useState<"up" | "down" | null>(null);
  const prevBidRef = useRef<number | null>(null);
  const prevAskRef = useRef<number | null>(null);
  const bidTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const askTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const prevBid = prevBidRef.current;
    const prevAsk = prevAskRef.current;

    if (prevBid !== null) {
      if (level.bidSize > prevBid) {
        setBidFlash("up");
      } else if (level.bidSize < prevBid) {
        setBidFlash("down");
      }

      if (bidTimerRef.current) {
        clearTimeout(bidTimerRef.current);
      }

      bidTimerRef.current = setTimeout(() => {
        setBidFlash(null);
      }, 250);
    }

    if (prevAsk !== null) {
      if (level.askSize > prevAsk) {
        setAskFlash("up");
      } else if (level.askSize < prevAsk) {
        setAskFlash("down");
      }

      if (askTimerRef.current) {
        clearTimeout(askTimerRef.current);
      }

      askTimerRef.current = setTimeout(() => {
        setAskFlash(null);
      }, 250);
    }

    prevBidRef.current = level.bidSize;
    prevAskRef.current = level.askSize;

    return () => {
      if (bidTimerRef.current) {
        clearTimeout(bidTimerRef.current);
      }
      if (askTimerRef.current) {
        clearTimeout(askTimerRef.current);
      }
    };
  }, [level.bidSize, level.askSize]);

  const bidFlashClass =
    bidFlash === "up"
      ? priceLadderClasses.bidFlashUp
      : bidFlash === "down"
        ? priceLadderClasses.bidFlashDown
        : "";

  const askFlashClass =
    askFlash === "up"
      ? priceLadderClasses.askFlashUp
      : askFlash === "down"
        ? priceLadderClasses.askFlashDown
        : "";

  return (
    <tr className={priceLadderClasses.rowHover}>
      <td className={priceLadderClasses.priceCell}>
        ${level.price.toFixed(2)}
      </td>
      <td
        className={`${priceLadderClasses.bidCellBase} ${priceLadderClasses.bidHover} ${bidFlashClass}`}
        onClick={() => onBidClick(level)}
      >
        {level.bidSize}
      </td>
      <td
        className={`${priceLadderClasses.askCellBase} ${priceLadderClasses.askHover} ${askFlashClass}`}
        onClick={() => onAskClick(level)}
      >
        {level.askSize}
      </td>
    </tr>
  );
});
