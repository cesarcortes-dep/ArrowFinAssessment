import { useMockPriceFeed } from "./hooks";
import { type PriceLevel } from "./types";
import { PriceRow } from "./PriceRow";
import { priceLadderClasses } from "./styles";

export function PriceLadder() {
  const data = useMockPriceFeed();

  const handleBidClick = (level: PriceLevel) => {
    console.log(
      `buy limit | Price: ${level.price.toFixed(2)} side: BID`,
    );
  };

  const handleAskClick = (level: PriceLevel) => {
    console.log(
      `sel Limit | Price: ${level.price.toFixed(2)} sider: ASK`,
    );
  };

  if (!data) {
    return <div>loading data </div>;
  }

  return (
    <div className={priceLadderClasses.container}>
      <h2 className={priceLadderClasses.title}>{data.symbol} - Price Ladder</h2>

      <div className={priceLadderClasses.tableWrapper}>
        <table className={priceLadderClasses.table}>
          <thead className={priceLadderClasses.headerRow}>
            <tr>
              <th className={priceLadderClasses.headerCellLeft}>Price</th>
              <th className={priceLadderClasses.headerCellRight}>Bid Size</th>
              <th className={priceLadderClasses.headerCellRight}>Ask Size</th>
            </tr>
          </thead>
          <tbody>
            {data.levels.map((level) => (
              <PriceRow
                key={level.price}
                level={level}
                onBidClick={handleBidClick}
                onAskClick={handleAskClick}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className={priceLadderClasses.footer}>
        last update: {new Date(data.lastUpdate).toLocaleTimeString()}
      </div>
    </div>
  );
}
