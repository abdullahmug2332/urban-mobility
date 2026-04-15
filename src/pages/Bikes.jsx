import { useEffect, useState } from "react";
import { fetchBikes } from "../services/api";

export default function Bikes() {
  const [bikes, setBikes] = useState([]);

  useEffect(() => {
    fetchBikes().then((res) => setBikes(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Bike Availability</h1>

      {bikes.map((b) => (
        <div key={b.id} className="border p-3 mt-2">
          {b.station} - {b.bikes} bikes available
        </div>
      ))}
    </div>
  );
}