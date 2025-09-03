import { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import { marketPrices } from "../services/dummyData";

const MarketPrices = () => {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return marketPrices.filter(
      (m) =>
        m.cropName.toLowerCase().includes(q) ||
        m.region.toLowerCase().includes(q) ||
        m.market.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <input
            className="input-field max-w-xs"
            placeholder="Search crop, region, market"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Card>

      <Card>
        <Table
          headers={["Crop", "Region", "Market", "Price", "Date"]}
          data={filtered}
          renderRow={(m) => (
            <tr key={m.id}>
              <td className="px-6 py-4 whitespace-nowrap">{m.cropName}</td>
              <td className="px-6 py-4 whitespace-nowrap">{m.region}</td>
              <td className="px-6 py-4 whitespace-nowrap">{m.market}</td>
              <td className="px-6 py-4 whitespace-nowrap">{m.price} {m.unit}</td>
              <td className="px-6 py-4 whitespace-nowrap">{m.date}</td>
            </tr>
          )}
        />
      </Card>
    </div>
  );
};

export default MarketPrices;


