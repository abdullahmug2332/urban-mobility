export const getNearbyStops = () => {
  return Promise.resolve({
    data: [
      { id: 1, name: "Central Bus Stop", distance: "200m" },
      { id: 2, name: "City Rail Station", distance: "500m" },
    ],
  });
};