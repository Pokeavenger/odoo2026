export function useFuel() {
  return {
    fuelLogs: [],
    loading: false,
    fetchFuelLogs: async () => {},
    createFuelLog: async (data) => {},
    updateFuelLog: async (id, data) => {},
    deleteFuelLog: async (id) => {},
  };
}
export default useFuel;
