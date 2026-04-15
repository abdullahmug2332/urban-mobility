import { useEffect, useState } from "react";
import { fetchServiceUpdates } from "../services/api";

export default function ServiceUpdates() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServiceUpdates()
      .then((res) => setUpdates(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className=" p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold ">
            Live Service Updates
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Real-time notifications about system status and improvements
          </p>
        </div>

        {/* Content */}
        <div className="space-y-3">
          {loading ? (
            <div className="text-gray-500">Loading updates...</div>
          ) : updates.length === 0 ? (
            <div className="text-gray-500  p-4 rounded border">
              No updates available right now.
            </div>
          ) : (
            updates.map((u) => (
              <div
                key={u.id}
                className="shadow-sm hover:shadow-md transition p-4 rounded-lg"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                    {u.type}
                  </span>
                  <span className="text-xs text-gray-400">
                    Just now
                  </span>
                </div>

                <p className="text-gray-700 text-sm">
                  {u.message}
                </p>

                <p className="text-xs text-gray-400 mt-2">
                  Stay tuned for more updates from the system.
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}