export function useVehicles() {
  return {
    vehicles: [],
    loading: false,
    fetchVehicles: async () => {},
    createVehicle: async (data) => {},
    updateVehicle: async (id, data) => {},
    deleteVehicle: async (id) => {},
  };
}
export default useVehicles;
