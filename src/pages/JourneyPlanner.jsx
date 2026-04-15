import { useState } from "react";
import { fetchJourney } from "../services/api";

export default function JourneyPlanner() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [routes, setRoutes] = useState([]);

  const handleSearch = async () => {
    const res = await fetchJourney(from, to);
    setRoutes(res.data);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Journey Planner</h1>

      <input
        placeholder="From"
        onChange={(e) => setFrom(e.target.value)}
        className="border p-2 mr-2"
      />
      <input
        placeholder="To"
        onChange={(e) => setTo(e.target.value)}
        className="border p-2 mr-2"
      />
      <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2">
        Search
      </button>

      <div className="mt-4">
        {routes.map((r) => (
          <div key={r.id} className="border p-3 mb-2">
            {r.mode} - {r.duration} - {r.cost}
          </div>
        ))}
      </div>
    </div>
  );
}