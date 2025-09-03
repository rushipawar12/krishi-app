import { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import { inventory } from "../services/dummyData";

const Inventory = () => {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return inventory.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q) ||
        i.status.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <input
            className="input-field max-w-xs"
            placeholder="Search item, category, status"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Card>

      <Card>
        <Table
          headers={["Item", "Category", "Qty", "Unit", "Last Updated", "Status"]}
          data={filtered}
          renderRow={(i) => (
            <tr key={i.id}>
              <td className="px-6 py-4 whitespace-nowrap">{i.name}</td>
              <td className="px-6 py-4 whitespace-nowrap">{i.category}</td>
              <td className="px-6 py-4 whitespace-nowrap">{i.quantity}</td>
              <td className="px-6 py-4 whitespace-nowrap">{i.unit}</td>
              <td className="px-6 py-4 whitespace-nowrap">{i.lastUpdated}</td>
              <td className="px-6 py-4 whitespace-nowrap">{i.status}</td>
            </tr>
          )}
        />
      </Card>
    </div>
  );
};

export default Inventory;


