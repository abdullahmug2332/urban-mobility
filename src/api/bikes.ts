export const getBikes = () => {
  return Promise.resolve({
    data: [
      { id: 1, station: "Park Lane", bikes: 5 },
      { id: 2, station: "Main Square", bikes: 2 },
    ],
  });
};