import Card from "../components/Card";
import { crops, farmers, inventory, weatherData } from "../services/dummyData";

const Dashboard = () => {
  const totalCrops = crops.length;
  const activeFarmers = farmers.length;
  const totalInventoryItems = inventory.length;
  const lowStockItems = inventory.filter((i) => i.status === "Low Stock").length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <p className="text-sm text-gray-500">Total Crops</p>
          <p className="text-3xl font-bold mt-1">{totalCrops}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Active Farmers</p>
          <p className="text-3xl font-bold mt-1">{activeFarmers}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Inventory Items</p>
          <p className="text-3xl font-bold mt-1">{totalInventoryItems}</p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500">Low Stock Alerts</p>
          <p className="text-3xl font-bold mt-1">{lowStockItems}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4">Recent Crops</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-gray-500 text-sm">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Season</th>
                  <th className="py-2 pr-4">Sowing</th>
                  <th className="py-2 pr-4">Harvest</th>
                  <th className="py-2 pr-4">Area</th>
                </tr>
              </thead>
              <tbody>
                {crops.slice(0, 5).map((c) => (
                  <tr key={c.id} className="border-t">
                    <td className="py-2 pr-4">{c.name}</td>
                    <td className="py-2 pr-4">{c.season}</td>
                    <td className="py-2 pr-4">{c.sowingDate}</td>
                    <td className="py-2 pr-4">{c.harvestDate}</td>
                    <td className="py-2 pr-4">{c.area} ac</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold mb-2">Weather Overview</h2>
          <div className="text-sm text-gray-600">{weatherData.current.location}</div>
          <div className="mt-2 text-4xl font-bold">{weatherData.current.temperature}°C</div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-sm">
            <div>
              <div className="text-gray-500">Humidity</div>
              <div className="font-medium">{weatherData.current.humidity}%</div>
            </div>
            <div>
              <div className="text-gray-500">Wind</div>
              <div className="font-medium">{weatherData.current.windSpeed} km/h</div>
            </div>
            <div>
              <div className="text-gray-500">Condition</div>
              <div className="font-medium">{weatherData.current.condition}</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;


