import { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import { farmers } from "../services/dummyData";

const Farmers = () => {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return farmers.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.mobile.toLowerCase().includes(q) ||
        f.address.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <input
            className="input-field max-w-xs"
            placeholder="Search name, mobile, address"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </Card>

      <Card>
        <Table
          headers={["Name", "Mobile", "Land Size (ac)", "Crops", "Address", "Joined"]}
          data={filtered}
          renderRow={(f) => (
            <tr key={f.id}>
              <td className="px-6 py-4 whitespace-nowrap">{f.name}</td>
              <td className="px-6 py-4 whitespace-nowrap">{f.mobile}</td>
              <td className="px-6 py-4 whitespace-nowrap">{f.landSize}</td>
              <td className="px-6 py-4 whitespace-nowrap">{f.crops.join(", ")}</td>
              <td className="px-6 py-4 whitespace-nowrap">{f.address}</td>
              <td className="px-6 py-4 whitespace-nowrap">{f.joinDate}</td>
            </tr>
          )}
        />
      </Card>
    </div>
  );
};

export default Farmers;


