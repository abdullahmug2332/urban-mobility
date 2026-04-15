import { useEffect, useState } from "react";
import { fetchStops } from "../services/api";

export default function NearbyStops() {
  const [stops, setStops] = useState([]);

  useEffect(() => {
    fetchStops().then((res) => setStops(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Nearby Stops</h1>

      {stops.map((s) => (
        <div key={s.id} className="border p-3 mt-2">
          {s.name} - {s.distance}
        </div>
      ))}
    </div>
  );
}