import { useMemo, useState } from "react";
import Card from "../components/Card";
import Table from "../components/Table";
import Modal from "../components/Modal";
import { crops as initialCrops } from "../services/dummyData";

const emptyForm = { id: null, name: "", season: "", sowingDate: "", harvestDate: "", area: "", location: "" };

const Crops = () => {
  const [crops, setCrops] = useState(initialCrops);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return crops.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.season.toLowerCase().includes(q) ||
        (c.location || "").toLowerCase().includes(q)
    );
  }, [crops, query]);

  const onDelete = (id) => setCrops((prev) => prev.filter((c) => c.id !== id));

  const onEdit = (crop) => {
    setForm({ ...crop });
    setIsOpen(true);
  };

  const onCreate = () => {
    setForm(emptyForm);
    setIsOpen(true);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.season) return;
    if (form.id == null) {
      const nextId = crops.length ? Math.max(...crops.map((c) => c.id)) + 1 : 1;
      setCrops((prev) => [...prev, { ...form, id: nextId, area: Number(form.area) || 0 }]);
    } else {
      setCrops((prev) => prev.map((c) => (c.id === form.id ? { ...form, area: Number(form.area) || 0 } : c)));
    }
    setIsOpen(false);
  };

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <input
            className="input-field max-w-xs"
            placeholder="Search crops, season, location"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="btn-primary" onClick={onCreate}>Add Crop</button>
        </div>
      </Card>

      <Card>
        <Table
          headers={["Name", "Season", "Sowing", "Harvest", "Area (ac)", "Location", "Actions"]}
          data={filtered}
          renderRow={(c) => (
            <tr key={c.id}>
              <td className="px-6 py-4 whitespace-nowrap">{c.name}</td>
              <td className="px-6 py-4 whitespace-nowrap">{c.season}</td>
              <td className="px-6 py-4 whitespace-nowrap">{c.sowingDate}</td>
              <td className="px-6 py-4 whitespace-nowrap">{c.harvestDate}</td>
              <td className="px-6 py-4 whitespace-nowrap">{c.area}</td>
              <td className="px-6 py-4 whitespace-nowrap">{c.location || "-"}</td>
              <td className="px-6 py-4 whitespace-nowrap space-x-2">
                <button className="btn-secondary" onClick={() => onEdit(c)}>Edit</button>
                <button className="btn-primary" onClick={() => onDelete(c.id)}>Delete</button>
              </td>
            </tr>
          )}
        />
      </Card>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={form.id ? "Edit Crop" : "Add Crop"}>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Crop Name</label>
            <input className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Season</label>
              <input className="input-field" value={form.season} onChange={(e) => setForm({ ...form, season: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Area (acres)</label>
              <input className="input-field" type="number" step="0.1" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Sowing Date</label>
              <input className="input-field" type="date" value={form.sowingDate} onChange={(e) => setForm({ ...form, sowingDate: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Harvest Date</label>
              <input className="input-field" type="date" value={form.harvestDate} onChange={(e) => setForm({ ...form, harvestDate: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <input className="input-field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setIsOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">{form.id ? "Update" : "Create"}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Crops;


